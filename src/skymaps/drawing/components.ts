import { geoDistance, geoPath } from 'd3-geo'
import {
  Feature,
  FeatureConstellationsProperties,
  FeatureDSOProperties,
  FeatureLinesProperties,
  FeatureStarProperties,
  Skymaps
} from '../types'
import { transformCoordinates } from '../data'
import { makeSymbol } from './symbols'
import { getDirectionForHorizontalCoordinates, getNadir, getZenith } from '../utils'
import {
  clampScale,
  clip,
  constName,
  dsoDisplay,
  dsoName,
  dsoSymbol,
  getPlanet,
  gridOrientation,
  planetSize,
  planetSymbol,
  scaleFontSize,
  setSkyStyle,
  setStyle,
  setStyleA,
  setTextStyle,
  starColor,
  starDesignation,
  starPropername,
  starSize
} from './helpers'

function drawOutlineOrBackground (sm: Skymaps, stroke: boolean) {
  sm.ctx!.save()
  const currentRotation = sm.mapGeoProjection.rotate()
  
  sm.mapGeoProjection.rotate([0, 0, 0])
  setStyle(sm, sm.config.background)
  sm.container
    .selectAll(sm.parentElement + ' .outline')
    .attr('d', sm.map)
  
  if (stroke) {
    sm.ctx!.globalAlpha = 1
    sm.ctx!.stroke()
  } else {
    sm.ctx!.fill()
  }
  
  sm.mapGeoProjection.rotate(currentRotation)
  sm.ctx!.restore()
}

// --- DATA-FREE ---

export function drawOutline (sm: Skymaps) {
  drawOutlineOrBackground(sm, true)
}

export function drawBackground (sm: Skymaps) {
  drawOutlineOrBackground(sm, false)
}

export function drawPlaneLines (sm: Skymaps) {
  sm.ctx?.save()
  for (let key in sm.config.lines) {
    // @ts-ignore
    if (!sm.config.lines[key].show) {
      continue
    }
    // @ts-ignore
    setStyle(sm, sm.config.lines[key])
    sm.container.selectAll(sm.parentElement + ' .' + key).attr('d', sm.map)
    sm.ctx!.stroke()
  }
  sm.ctx?.restore()
}

export function drawGraticule (sm: Skymaps) {
  sm.ctx?.save()
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  
  if ('lon' in sm.config.lines.graticule) {
    setTextStyle(sm, sm.config.lines.graticule.lon)
    sm.container
      .selectAll(sm.parentElement + ' .graticule_lon')
      .each(function (d: Feature) {
        const props = d.properties as FeatureLinesProperties
        const [b0, b1] = d.geometry.coordinates as number[]
        if (doClip && clip(a0, a1, b0, b1)) {
          const pt = sm.mapGeoProjection(d.geometry.coordinates)
          gridOrientation(sm, pt, props.orientation)
          sm.ctx!.fillText(props.value, pt[0], pt[1])
        }
      })
  }
  
  if ('lat' in sm.config.lines.graticule) {
    setTextStyle(sm, sm.config.lines.graticule.lat)
    sm.container
      .selectAll(sm.parentElement + ' .graticule_lat')
      .each(function (d: Feature) {
        const props = d.properties as FeatureLinesProperties
        const [b0, b1] = d.geometry.coordinates as number[]
        if (doClip && clip(a0, a1, b0, b1)) {
          var pt = sm.mapGeoProjection(d.geometry.coordinates)
          gridOrientation(sm, pt, props.orientation)
          sm.ctx!.fillText(props.value, pt[0], pt[1])
        }
      })
  }
  
  sm.ctx?.restore()
}

// --- DATA-FULL ---

// Size (px) of the offscreen probe used to plan Milky Way rendering.
const MW_PROBE_SIZE = 128
const MW_PROBE_RADIUS = MW_PROBE_SIZE * 0.45

type MilkyWayPlanItem = { feature: Feature, unclip: boolean }

function countOpaquePixels (ctx: CanvasRenderingContext2D): number {
  const { width, height } = ctx.canvas
  const data = ctx.getImageData(0, 0, width, height).data
  let count = 0
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 0) count++
  }
  return count
}

// Planning the Milky Way for clipped (e.g. azimuthal) projections.
//
// d3-geo's circle clip cannot reliably fill the wrap-around Milky Way contour polygons: at many
// orientations it mis-closes them and floods the whole visible disk in grey. Two independent
// rendering strategies each fix *different* orientations:
//   1. clipped fill with the orientation-correct winding (good away from the galactic poles), and
//   2. an unclipped fill masked to the visible disk in screen space — the far hemisphere projects
//      outside the disk on azimuthal projections (good toward the galactic poles).
// Since a real contour always covers less than the flooded disk, we render every candidate to a
// small offscreen probe and keep, per feature, whichever paints the least.
function planMilkyWay (sm: Skymaps): MilkyWayPlanItem[] {
  const features = sm.drawComponents.mwFeatures || []
  const reversed = sm.drawComponents.mwFeaturesReversed || []
  if (features.length === 0) {
    return []
  }

  let probe = sm.drawComponents.mwProbe
  if (!probe || !probe.ctx) {
    const canvas = document.createElement('canvas')
    canvas.width = MW_PROBE_SIZE
    canvas.height = MW_PROBE_SIZE
    probe = { canvas, ctx: canvas.getContext('2d', { willReadFrequently: true }) }
    sm.drawComponents.mwProbe = probe
  }
  const pctx = probe.ctx
  if (!pctx) {
    return features.map((feature) => ({ feature, unclip: false }))
  }

  const projection = sm.mapGeoProjection
  const probePath = geoPath().projection(projection).context(pctx)

  // Temporarily refit the shared projection into the probe canvas. The decision only depends on
  // rotation and clip angle (restored below), not on scale/translate, so this is safe.
  const savedScale = projection.scale()
  const savedTranslate = projection.translate()
  const savedClipAngle = projection.clipAngle()
  const rotation = projection.rotate()
  const viewCenter = [-rotation[0], -rotation[1]]
  const centerPoint = projection(viewCenter as [number, number])
  const offMeridian = projection([viewCenter[0], viewCenter[1] >= 0 ? viewCenter[1] - 90 : viewCenter[1] + 90] as [number, number])
  const diskRadius = (centerPoint && offMeridian)
    ? Math.hypot(offMeridian[0] - centerPoint[0], offMeridian[1] - centerPoint[1])
    : savedScale
  const fitScale = savedScale * MW_PROBE_RADIUS / (diskRadius || savedScale)

  const paint = (feature: Feature): number => {
    pctx.clearRect(0, 0, MW_PROBE_SIZE, MW_PROBE_SIZE)
    pctx.beginPath()
    probePath(feature as any)
    pctx.fill()
    return countOpaquePixels(pctx)
  }
  const paintUnclipped = (feature: Feature): number => {
    pctx.save()
    pctx.clearRect(0, 0, MW_PROBE_SIZE, MW_PROBE_SIZE)
    pctx.beginPath()
    pctx.arc(MW_PROBE_SIZE / 2, MW_PROBE_SIZE / 2, MW_PROBE_RADIUS, 0, 2 * Math.PI)
    pctx.clip()
    projection.clipAngle(null)
    pctx.beginPath()
    probePath(feature as any)
    pctx.fill()
    projection.clipAngle(savedClipAngle)
    pctx.restore()
    return countOpaquePixels(pctx)
  }

  const diskArea = Math.PI * MW_PROBE_RADIUS * MW_PROBE_RADIUS

  const plan: MilkyWayPlanItem[] = []
  try {
    projection.scale(fitScale).translate([MW_PROBE_SIZE / 2, MW_PROBE_SIZE / 2])
    for (let i = 0; i < features.length; i++) {
      const direct = paint(features[i])
      const flipped = paint(reversed[i])
      const clippedBest = Math.min(direct, flipped)
      // Only fall back to the (costlier) unclipped strategy when both clipped windings flood
      // a large part of the disk — i.e. the 90° clip mis-closed this contour either way.
      const unclipped = clippedBest > 0.5 * diskArea ? paintUnclipped(features[i]) : Infinity
      if (unclipped < clippedBest) {
        plan.push({ feature: features[i], unclip: true })
      } else if (flipped < direct) {
        plan.push({ feature: reversed[i], unclip: false })
      } else {
        plan.push({ feature: features[i], unclip: false })
      }
    }
  } finally {
    projection.scale(savedScale).translate(savedTranslate)
    projection.clipAngle(savedClipAngle)
  }
  return plan
}

function fillMilkyWayFeatures (sm: Skymaps, features: Feature[]) {
  const style = sm.config.mw.style
  for (const d of features) {
    setStyle(sm, style)
    sm.map(d)
    sm.ctx!.fill()
  }
}

export function drawMilkyWay (sm: Skymaps) {
  sm.ctx?.save()

  if (sm.projection?.clip) {
    const plan = planMilkyWay(sm)
    // Features the 90° clip handles correctly: render straight away.
    fillMilkyWayFeatures(sm, plan.filter((p) => !p.unclip).map((p) => p.feature))

    // Features that only render correctly unclipped: mask the canvas to the visible outline (so
    // the far hemisphere, projected outside the disk, is hidden) and fill with the angle-clip off.
    const unclipped = plan.filter((p) => p.unclip).map((p) => p.feature)
    if (unclipped.length > 0) {
      sm.ctx!.save()
      const rotation = sm.mapGeoProjection.rotate()
      sm.mapGeoProjection.rotate([0, 0, 0])
      sm.ctx!.beginPath()
      sm.container.selectAll(sm.parentElement + ' .outline').attr('d', sm.map)
      sm.ctx!.clip()
      sm.mapGeoProjection.rotate(rotation)
      const clipAngle = sm.mapGeoProjection.clipAngle()
      sm.mapGeoProjection.clipAngle(null)
      fillMilkyWayFeatures(sm, unclipped)
      sm.mapGeoProjection.clipAngle(clipAngle)
      sm.ctx!.restore()
    }
  } else {
    // Unclipped projection (whole sphere visible): the original fill + reversed-outline mask
    // works fine here, so keep it.
    sm.container
      .selectAll(sm.parentElement + ' .mw')
      .each(function (d: Feature) {
        setStyle(sm, sm.config.mw.style)
        sm.map(d)
        sm.ctx!.fill()
      })

    // paint mw-outside in background color
    if (sm.config.transform !== 'supergalactic' && sm.config.background.opacity > 0.95)
      sm.container
        .selectAll(sm.parentElement + ' .mwbg')
        .each(function (d: Feature) {
          setStyle(sm, sm.config.background)
          sm.map(d)
          sm.ctx!.fill()
        })
  }

  sm.ctx?.restore()
}

export function drawConstellationBorders (sm: Skymaps) {
  sm.ctx?.save()
  
  const boundScale = clampScale(sm.config.constellations.lineScale)
  sm.container
    .selectAll(sm.parentElement + ' .boundaryline')
    .each(function (d: Feature) {
      setStyle(sm, sm.config.constellations.boundStyle)
      sm.ctx!.lineWidth *= boundScale
      sm.map(d)
      sm.ctx!.stroke()
    })
  
  sm.ctx!.setLineDash([])
  sm.ctx?.restore()
  
  drawOutline(sm)
}

export function drawConstellationLines (sm: Skymaps) {
  sm.ctx?.save()
  
  const lineScale = clampScale(sm.config.constellations.lineScale)
  sm.container
    .selectAll(sm.parentElement + ' .constline')
    .each(function (d: Feature) {
      const props = d.properties as FeatureConstellationsProperties
      setStyleA(sm, props.rank, sm.config.constellations.lineStyle)
      sm.ctx!.lineWidth *= lineScale
      sm.map(d)
      sm.ctx!.stroke()
    })
  sm.ctx?.restore()
  
  drawOutline(sm)
}

export function drawConstellationNames (sm: Skymaps) {
  setTextStyle(sm, sm.config.constellations.nameStyle)
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  const labelScale = clampScale(sm.config.constellations.labelScale)

  sm.container
    .selectAll(sm.parentElement + ' .constname')
    .each(function (d: Feature) {
      const props = d.properties as FeatureConstellationsProperties
      const [b0, b1] = d.geometry.coordinates as number[]
      if (doClip && clip(a0, a1, b0, b1)) {
        setStyleA(sm, props.rank, sm.config.constellations.nameStyle)
        sm.ctx!.font = scaleFontSize(sm.ctx!.font, labelScale)
        var pt = sm.mapGeoProjection(d.geometry.coordinates)
        sm.ctx!.fillText(constName(sm, d), pt[0], pt[1])
      }
    })
  
  sm.ctx?.restore()
}

export function drawStars (sm: Skymaps) {
  sm.ctx?.save()
  setStyle(sm, sm.config.stars.style)
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  const stars = sm.drawComponents.stars || []
  const labelScale = clampScale(sm.config.stars.labelScale)

  for (const d of stars) {
    const props = d.properties as FeatureStarProperties
    const [b0, b1] = d.geometry.coordinates as number[]
    if (!(doClip && props.mag <= sm.config.stars.limit && clip(a0, a1, b0, b1))) {
      continue
    }
    const pt = sm.mapGeoProjection(d.geometry.coordinates)
    const r = starSize(sm, props)
    sm.ctx!.fillStyle = starColor(sm, props)
    sm.ctx!.beginPath()
    sm.ctx!.arc(pt[0], pt[1], r, 0, 2 * Math.PI)
    sm.ctx!.closePath()
    sm.ctx!.fill()
    
    // @ts-ignore
    if (sm.dataLoader.data['starnames']) {
      if (sm.config.stars.designation && props.mag <= sm.config.stars.designationLimit * sm.drawParams.adapt) {
        setTextStyle(sm, sm.config.stars.designationStyle)
        sm.ctx!.font = scaleFontSize(sm.ctx!.font, labelScale)
        // @ts-ignore
        sm.ctx!.fillText(starDesignation(sm, d.id), pt[0] + r, pt[1])
      }
      if (sm.config.stars.propername && props.mag <= sm.config.stars.propernameLimit * sm.drawParams.adapt) {
        setTextStyle(sm, sm.config.stars.propernameStyle)
        sm.ctx!.font = scaleFontSize(sm.ctx!.font, labelScale)
        // @ts-ignore
        sm.ctx!.fillText(starPropername(sm, d.id), pt[0] - r, pt[1])
      }
    }
  }
  
  sm.ctx?.restore()
}

export function drawDSOs (sm: Skymaps) {
  sm.ctx?.save()
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  const dsos = sm.drawComponents.dsos || []
  const labelScale = clampScale(sm.config.dsos.labelScale)

  for (const d of dsos) {
    const props = d.properties as FeatureDSOProperties
    const [b0, b1] = d.geometry.coordinates as number[]
    if (!(doClip && dsoDisplay(sm, props, sm.config.dsos.limit) && clip(a0, a1, b0, b1))) {
      continue
    }
    const pt = sm.mapGeoProjection(d.geometry.coordinates)
    const type = props.type
    setStyle(sm, sm.config.dsos.colors ? sm.config.dsos.symbols[type] : sm.config.dsos.style)
    const r = dsoSymbol(sm, props, pt)
    if ('stroke' in sm.config.dsos.symbols[type]) {
      sm.ctx!.stroke()
    } else {
      sm.ctx!.fill()
    }
    
    if (sm.config.dsos.names && dsoDisplay(sm, props, sm.config.dsos.nameLimit * sm.drawParams.adapt)) {
      setTextStyle(sm, sm.config.dsos.nameStyle)
      sm.ctx!.font = scaleFontSize(sm.ctx!.font, labelScale)
      if (sm.config.dsos.colors) {
        sm.ctx!.fillStyle = sm.config.dsos.symbols[type].fill
      }
      sm.ctx!.fillText(dsoName(sm, d), pt[0] + r, pt[1] - r)
    }
  }
  
  sm.ctx?.restore()
}

export function drawPlanets (sm: Skymaps) {
  if (!sm.dataLoader.origin) return
  const dt = sm.date
  const o = sm.dataLoader.origin(dt).spherical()
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  
  sm.ctx?.save()
  sm.container
    .selectAll(sm.parentElement + ' .planet')
    .each(function (d: Feature) {
      // @ts-ignore
      const id = d.id()
      let r = 12 * sm.drawParams.adapt
      // @ts-ignore
      const p = d(dt).equatorial(o)
      const pos = transformCoordinates('Point', p.ephemeris.pos, sm.config.transform)  //transform;
      const symbol = makeSymbol()
      if (doClip && clip(a0, a1, pos[0], pos[1])) {
        const pt = sm.mapGeoProjection(pos)
        const sym = sm.config.planets.symbols[id]
        if (sm.config.planets.symbolType === 'letter') {
          setTextStyle(sm, sm.config.planets.symbolStyle)
          sm.ctx!.fillStyle = sym.fill
          sm.ctx!.fillText(sym.letter, pt[0], pt[1])
        } else if (id === 'lun') {
          if ('size' in sym && Number.isFinite(sym.size)) {
            r = sym.size! * sm.drawParams.adapt
          }
          sm.ctx!.fillStyle = sym.fill
          symbol.type('crescent').size(r * r).age(p.ephemeris.age).position(pt)(sm.ctx)
        } else if (sm.config.planets.symbolType === 'disk') {
          r = 'size' in sym && Number.isFinite(sym.size) ? sym.size! * sm.drawParams.adapt : planetSize(sm, p.ephemeris)
          sm.ctx!.fillStyle = sym.fill
          symbol.type('circle').size(r * r).position(pt)(sm.ctx)
          sm.ctx!.fill()
        } else if (sm.config.planets.symbolType === 'symbol') {
          setTextStyle(sm, sm.config.planets.symbolStyle)
          sm.ctx!.font = planetSymbol(sm, sm.config.planets.symbolStyle.font)
          sm.ctx!.fillStyle = sym.fill
          sm.ctx!.fillText(sym[sm.config.planets.symbolType], pt[0], pt[1])
        }
        //name
        if (sm.config.planets.names) {
          var name = p[sm.config.planets.namesType]
          // Use the configurable nameStyle.fill (set by setTextStyle) so host colour changes
          // take effect, instead of forcing the per-planet symbol colour.
          setTextStyle(sm, sm.config.planets.nameStyle)
          sm.ctx!.fillText(name, pt[0] - r / 2, pt[1] + r / 2)
        }
      }
    })
  
  sm.ctx?.restore()
}

export function drawHorizon (sm: Skymaps) {
  if (sm.date && sm.location && sm.drawComponents.horizon) {
    const nadir = getNadir(getZenith(sm.date, sm.location, sm.config.transform))
    // @ts-ignore
    sm.drawComponents.horizon.center(nadir)
    
    sm.ctx!.save()
    setStyle(sm, sm.config.horizon)
    sm.container
      .selectAll(sm.parentElement + ' .horizon')
      .datum((sm.drawComponents.horizon as any)())
      .attr('d', sm.map)
    // The configured opacity applies only to the faint "below the horizon" fill.
    sm.ctx!.fill()
    // The horizon line itself must stay clearly visible, so stroke it at full opacity.
    if (sm.config.horizon.stroke) {
      sm.ctx!.globalAlpha = 1
      sm.ctx!.stroke()
    }
    sm.ctx!.restore()
  }
}

// Draw cardinal direction markers (N / E / 180º / 270º) and azimuth ticks around the map.
// They are pinned to the visible disk rim (the outline circle) in the BEARING of each
// direction, so they hug the circle even after a drag-recenter moves the true horizon inward
// (when zenith-centred the rim already IS the horizon, so this is exact). Positions follow the
// current date/location/transform and the `flipEastWest` orientation via the projection.
export function drawCardinals (sm: Skymaps) {
  const cfg = sm.config.cardinals
  if (!cfg.show || !sm.date || !sm.location) {
    return
  }

  const projection = sm.mapGeoProjection
  const [cx, cy] = projection.translate()

  // Disk-rim radius = projection of a point 90° from the current centre.
  const rotation = projection.rotate()
  const viewCenter = [-rotation[0], -rotation[1]]
  const rimPoint = projection([viewCenter[0], viewCenter[1] >= 0 ? viewCenter[1] - 90 : viewCenter[1] + 90])
  const radius = rimPoint
    ? Math.hypot(rimPoint[0] - cx, rimPoint[1] - cy)
    : Math.min(sm.setup.canvas.w, sm.setup.canvas.h) / 2

  // Screen angle from the centre toward an azimuth on the horizon. aa-js measures azimuth from
  // the South, so North-based azimuths (0=N, 90=E, 180=S, 270=W) are converted with +180.
  const bearing = (azimuth: number): number | null => {
    const dir = getDirectionForHorizontalCoordinates({ altitude: 0, azimuth: azimuth + 180 }, sm.date, sm.location, sm.config.transform)
    const p = projection([dir[0], dir[1]])
    if (!p) {
      return null
    }
    return Math.atan2(p[1] - cy, p[0] - cx)
  }

  sm.ctx!.save()

  // Radial azimuth ticks every 10°, sitting on the rim and pointing inward.
  sm.ctx!.beginPath()
  sm.ctx!.strokeStyle = cfg.stroke
  sm.ctx!.lineWidth = 1
  sm.ctx!.globalAlpha = cfg.opacity
  for (let az = 0; az < 360; az += 10) {
    const a = bearing(az)
    if (a === null) {
      continue
    }
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    sm.ctx!.moveTo(cx + radius * dx, cy + radius * dy)
    sm.ctx!.lineTo(cx + (radius - 6) * dx, cy + (radius - 6) * dy)
  }
  sm.ctx!.stroke()

  // Labels just outside the rim, along each direction's bearing.
  sm.ctx!.fillStyle = cfg.fill
  sm.ctx!.font = cfg.font
  sm.ctx!.textAlign = 'center'
  sm.ctx!.textBaseline = 'middle'
  const labels: Array<[number, string]> = [
    [0, cfg.northLabel],
    [90, cfg.eastLabel],
    [180, '180º'],
    [270, '270º']
  ]
  for (const [az, text] of labels) {
    const a = bearing(az)
    if (a === null) {
      continue
    }
    sm.ctx!.fillText(text, cx + (radius + 12) * Math.cos(a), cy + (radius + 12) * Math.sin(a))
  }

  sm.ctx!.restore()
}

export function drawDaylight (sm: Skymaps) {
  if (sm.date && sm.location && sm.drawComponents.daylight) {
    var sol = getPlanet(sm, 'sol', sm.date)
    if (sol) {
      let up = getZenith(sm.date, sm.location, sm.config.transform)
      // @ts-ignore
      let solpos = sol.ephemeris.pos
      let dist = geoDistance(up as [number, number], solpos as [number, number])
      let pt = sm.mapGeoProjection(solpos)
      
      // @ts-ignore
      sm.drawComponents.daylight.center(solpos)
      
      sm.ctx!.save()
      setSkyStyle(sm, dist, pt)
      sm.container
        .selectAll(sm.parentElement + ' .daylight')
        .datum((sm.drawComponents.daylight as any)())
        .attr('d', sm.map)
      
      sm.ctx!.fill()
      sm.ctx!.fillStyle = '#fff'
      
      const doClip = sm.projection!.clip
      const [a0, a1] = sm.config.center
      
      if (doClip && clip(a0, a1, solpos[0], solpos[1])) {
        sm.ctx!.beginPath()
        sm.ctx!.arc(pt[0], pt[1], 6, 0, 2 * Math.PI)
        sm.ctx!.closePath()
        sm.ctx!.fill()
      }
      sm.ctx!.restore()
    }
  }
}
