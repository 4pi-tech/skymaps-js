import {
  Feature,
  FeatureConstellationsProperties,
  FeatureCustomLineProperties,
  FeatureCustomPointProperties,
  FeatureDSOProperties,
  FeatureLinesProperties,
  FeatureStarProperties,
  GeometryMultiLineString,
  Skymap
} from '../types'
import { preparePlanetKeplerData, transformCoordinates } from '../data'
import { makeSymbol } from './symbols'
import {
  clip,
  constName,
  dsoDisplay,
  dsoName,
  dsoSymbol,
  gridOrientation,
  planetSize,
  planetSymbol,
  setStyle,
  setStyleA,
  setTextStyle,
  starColor,
  starDesignation,
  starPropername,
  starSize
} from './helpers'
import {
  prepareConstellationBordersDrawing,
  prepareConstellationLinesDrawing,
  prepareConstellationNamesDrawing,
  prepareCustomDrawing,
  prepareDSOsDrawing,
  prepareMilkyWayDrawing,
  preparePlaneLinesDrawing,
  preparePlanetsDrawing,
  prepareStarsDrawing
} from './preparation'

export function refreshDrawParams (sm: Skymap) {
  sm.ctx!.setTransform(sm.setup.pixelRatio, 0, 0, sm.setup.pixelRatio, 0, 0)

  const currentRotation = sm.mapGeoProjection.rotate()
  sm.config.center = [-currentRotation[0], -currentRotation[1], currentRotation[2]]

  const width = sm.setup.container.w
  const zoomLevel = sm.setup.zoom.level
  const scale = sm.projection!.scale * width / 1024 * zoomLevel

  sm.drawParams = {
    adapt: sm.config.adaptable ? Math.sqrt(sm.mapGeoProjection.scale() / scale) : 1,
    starbase: sm.config.stars.size,
    starexp: sm.config.stars.exponent,
    dsobase: sm.config.dsos.size || sm.config.stars.size,
    dsoexp: sm.config.dsos.exponent || sm.config.stars.exponent
  }
}

export function clearCanvas (sm: Skymap) {
  sm.ctx?.clearRect(0, 0, sm.setup.canvas.w, sm.setup.canvas.h)
}

export function drawOutline (sm: Skymap, stroke?: boolean) {
  sm.ctx?.save()
  const currentRotation = sm.mapGeoProjection.rotate()

  sm.mapGeoProjection.rotate([0, 0, 0])
  setStyle(sm, sm.config.background)
  sm.container
    .selectAll(sm.parentElement + ' .outline')
    .attr('d', sm.map)

  if (stroke === true) {
    sm.ctx!.globalAlpha = 1
    sm.ctx!.stroke()
  } else {
    sm.ctx!.fill()
  }

  sm.mapGeoProjection.rotate(currentRotation)
  sm.ctx?.restore()
}

export async function drawMilkyWay (sm: Skymap) {
  if (!sm.config.mw.show) {
    return
  }

  if (!sm.dataLoader.hasData('mw') || !sm.started) {
    const mwData = await sm.dataLoader.getRemoteData('mw')
    prepareMilkyWayDrawing(sm, mwData)
  }

  sm.ctx?.save()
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

  sm.ctx?.restore()
}

export function drawPlaneLines (sm: Skymap) {
  if (!sm.started) {
    preparePlaneLinesDrawing(sm)
  }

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

export function drawGraticule (sm: Skymap) {
  sm.ctx?.save()

  if ('lon' in sm.config.lines.graticule) {
    setTextStyle(sm, sm.config.lines.graticule.lon)
    sm.container
      .selectAll(sm.parentElement + ' .graticule_lon')
      .each(function (d: Feature) {
        const props = d.properties as FeatureLinesProperties
        if (clip(sm, d.geometry.coordinates)) {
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
        if (clip(sm, d.geometry.coordinates)) {
          var pt = sm.mapGeoProjection(d.geometry.coordinates)
          gridOrientation(sm, pt, props.orientation)
          sm.ctx!.fillText(props.value, pt[0], pt[1])
        }
      })
  }

  sm.ctx?.restore()
}

export async function drawConstellations (sm: Skymap) {
  sm.ctx?.save()

  if (sm.config.constellations.bounds) {

    if (!sm.dataLoader.hasData('constellations.borders') || !sm.started) {
      const constellationBordersData = await sm.dataLoader.getRemoteData('constellations.borders')
      prepareConstellationBordersDrawing(sm, constellationBordersData)
    }

    sm.container
      .selectAll(sm.parentElement + ' .boundaryline')
      .each(function (d: Feature) {
        setStyle(sm, sm.config.constellations.boundStyle)
        sm.map(d)
        sm.ctx!.stroke()
      })

    sm.ctx!.setLineDash([])
  }

  if (sm.config.constellations.lines) {

    if (!sm.dataLoader.hasData('constellations.lines') || !sm.started) {
      const constellationLinesData = await sm.dataLoader.getRemoteData('constellations.lines')
      prepareConstellationLinesDrawing(sm, constellationLinesData)
    }

    sm.container
      .selectAll(sm.parentElement + ' .constline')
      .each(function (d: Feature) {
        const props = d.properties as FeatureConstellationsProperties
        setStyleA(sm, props.rank, sm.config.constellations.lineStyle)
        sm.map(d)
        sm.ctx!.stroke()
      })
  }

  if (sm.config.constellations.bounds || sm.config.constellations.lines) {
    drawOutline(sm, true)
  }

  if (sm.config.constellations.names) {

    if (!sm.dataLoader.hasData('constellations') || !sm.started) {
      const constellationNamesData = await sm.dataLoader.getRemoteData('constellations')
      prepareConstellationNamesDrawing(sm, constellationNamesData)
    }

    setTextStyle(sm, sm.config.constellations.nameStyle)
    sm.container
      .selectAll(sm.parentElement + ' .constname')
      .each(function (d: Feature) {
        const props = d.properties as FeatureConstellationsProperties
        if (clip(sm, d.geometry.coordinates)) {
          setStyleA(sm, props.rank, sm.config.constellations.nameStyle)
          var pt = sm.mapGeoProjection(d.geometry.coordinates)
          sm.ctx!.fillText(constName(sm, d), pt[0], pt[1])
        }
      })
  }

  sm.ctx?.restore()
}

export async function drawStars (sm: Skymap) {
  if (!sm.config.stars.show) {
    return
  }

  if (!sm.dataLoader.hasData(sm.config.stars.data) || !sm.started) {
    const starsData = await sm.dataLoader.getRemoteData(sm.config.stars.data)
    prepareStarsDrawing(sm, starsData)
  }

  await sm.dataLoader.getRemoteData('starnames')

  sm.ctx?.save()
  setStyle(sm, sm.config.stars.style)
  sm.container
    .selectAll(sm.parentElement + ' .star')
    .each(function (d: Feature) {
      const props = d.properties as FeatureStarProperties
      if (clip(sm, d.geometry.coordinates) && props.mag <= sm.config.stars.limit) {
        const pt = sm.mapGeoProjection(d.geometry.coordinates)
        const r = starSize(sm, props)
        sm.ctx!.fillStyle = starColor(sm, props)
        sm.ctx!.beginPath()
        sm.ctx!.arc(pt[0], pt[1], r, 0, 2 * Math.PI)
        sm.ctx!.closePath()
        sm.ctx!.fill()

        if (sm.dataLoader.data['starnames']) {
          if (sm.config.stars.designation && props.mag <= sm.config.stars.designationLimit * sm.drawParams.adapt) {
            setTextStyle(sm, sm.config.stars.designationStyle)
            sm.ctx!.fillText(starDesignation(sm, d.id), pt[0] + r, pt[1])
          }
          if (sm.config.stars.propername && props.mag <= sm.config.stars.propernameLimit * sm.drawParams.adapt) {
            setTextStyle(sm, sm.config.stars.propernameStyle)
            sm.ctx!.fillText(starPropername(sm, d.id), pt[0] - r, pt[1])
          }
        }
      }
    })
  sm.ctx?.restore()
}

export async function drawDSOs (sm: Skymap) {
  if (!sm.config.dsos.show) {
    return
  }

  if (!sm.dataLoader.hasData('dsos.bright') || !sm.started) {
    const dsosData = await sm.dataLoader.getRemoteData('dsos.bright')
    prepareDSOsDrawing(sm, dsosData)
  }

  await sm.dataLoader.getRemoteData('dsonames')

  sm.ctx?.save()

  sm.container
    .selectAll(sm.parentElement + ' .dso')
    .each(function (d: Feature) {
      const props = d.properties as FeatureDSOProperties
      if (clip(sm, d.geometry.coordinates) && dsoDisplay(sm, props, sm.config.dsos.limit)) {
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
          if (sm.config.dsos.colors) {
            sm.ctx!.fillStyle = sm.config.dsos.symbols[type].fill
          }
          sm.ctx!.fillText(dsoName(sm, d), pt[0] + r, pt[1] - r)
        }
      }
    })

  sm.ctx?.restore()
}

export async function drawPlanets (sm: Skymap) {
  if (!sm.config.planets.show) {
    return
  }

  if (!sm.dataLoader.hasData('planets') || !sm.started) {
    const remotePlanetsData = await sm.dataLoader.getRemoteData('planets')
    const { data, origin } = preparePlanetKeplerData(remotePlanetsData, sm.config)
    preparePlanetsDrawing(sm, data)
    sm.dataLoader.data.origin = origin
  }

  const dt = sm.date
  const o = sm.dataLoader.data.origin(dt).spherical()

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
      if (clip(sm, pos)) {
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
          setTextStyle(sm, sm.config.planets.nameStyle)
          sm.ctx!.fillStyle = sym.fill
          sm.ctx!.fillText(name, pt[0] - r / 2, pt[1] + r / 2)
        }
      }
    })
  sm.ctx?.restore()
}

const drawCapsule = function (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, options = {}): void {
  ctx.save()
  ctx.strokeStyle = 'black'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
  if (w < 2 * r) r = w / 2
  if (h < 2 * r) r = h / 2
  for (const key of Object.keys(options)) {
    // @ts-ignore
    ctx[key] = options[key]
  }
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  // @ts-ignore
  if (options.skipCorner === 'top-right') {
    ctx.lineTo(x + w, y)
  } else {
    ctx.arcTo(x + w, y, x + w, y + h, r)
  }
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

const drawCapsuleText = function (ctx: CanvasRenderingContext2D, x: number, y: number, text: string, options = {}): void {
  ctx.save()
  ctx.textAlign = 'center'
  for (const key of Object.keys(options)) {
    // @ts-ignore
    ctx[key] = options[key]
  }
  ctx.fillText(text, x, y)
  ctx.restore()
}

export function drawCustomData (sm: Skymap) {
  const keyPoints = '__custom__points__'
  sm.container.selectAll(sm.parentElement + ' .custompoints').remove()
  const formattedPointData = sm.dataLoader.getData(keyPoints, sm.customData.points)
  prepareCustomDrawing(sm, '.custompoints', 'custompoints', formattedPointData)

  const keyLines = '__custom__lines__'
  sm.container.selectAll(sm.parentElement + ' .customlines').remove()
  const formattedLinesData = sm.dataLoader.getData(keyLines, sm.customData.lines)
  prepareCustomDrawing(sm, '.customlines', 'customlines', formattedLinesData)

  const defaultStyle = {
    fillStyle: 'yellow',
    lineWidth: 3,
    strokeStyle: 'yellow'
  }

  sm.ctx?.save()
  sm.container
    .selectAll(sm.parentElement + ' .custompoints')
    .each(function (d: Feature) {
      if (clip(sm, d.geometry.coordinates)) {
        const props = d.properties as FeatureCustomPointProperties
        const options = { ...defaultStyle, ...props.style }
        for (const key of Object.keys(options)) {
          // @ts-ignore
          sm.ctx![key] = options[key]
        }
        const pt = sm.mapGeoProjection(d.geometry.coordinates)

        sm.ctx!.beginPath()
        sm.ctx!.arc(pt[0], pt[1], props.dim, 0, 2 * Math.PI)
        sm.ctx!.closePath()
        sm.ctx!.fill()

        const [w, h] = [sm.ctx!.measureText(props.name).width + 4, 14]
        drawCapsule(sm.ctx!, pt[0] - 10 - w, pt[1] - 2, w + 8, h, 3, { strokeStyle: 'white' })
        drawCapsuleText(sm.ctx!, pt[0] - w / 2 - 6, pt[1] + h - 6, props.name, { textAlign: 'center', fillStyle: 'black' })
      }
    })

  sm.container
    .selectAll(sm.parentElement + ' .customlines')
    .each(function (d: Feature) {
      sm.ctx!.beginPath()

      const props = d.properties as FeatureCustomLineProperties
      const options = { ...defaultStyle, ...props.style }
      for (const key of Object.keys(options)) {
        // @ts-ignore
        sm.ctx![key] = options[key]
      }

      const geom = d.geometry as GeometryMultiLineString
      geom.coordinates.forEach((coords: number[][]) => {
        coords.forEach((c, index) => {
          if (clip(sm, d.geometry.coordinates)) {
            const pt = sm.mapGeoProjection(c)
            if (index === 0) {
              sm.ctx!.moveTo(pt[0], pt[1])
            } else {
              sm.ctx!.lineTo(pt[0], pt[1])
            }
          }
        })
      })

      sm.ctx!.stroke()

      // --- name

      const nameOptions = { ...defaultStyle, ...props.style }
      for (const key of Object.keys(nameOptions)) {
        // @ts-ignore
        sm.ctx![key] = nameOptions[key]
      }
      const namePoint = sm.mapGeoProjection(props.nameCoordinates)
      const [w, h] = [sm.ctx!.measureText(props.name).width + 4, 14]
      drawCapsule(sm.ctx!, namePoint[0] - 10 - w, namePoint[1] - 2, w + 8, h, 3, { strokeStyle: 'white' })
      drawCapsuleText(sm.ctx!, namePoint[0] - w / 2 - 6, namePoint[1] + h - 6, props.name, { textAlign: 'center', fillStyle: 'black' })
    })

  sm.ctx?.restore()
}
