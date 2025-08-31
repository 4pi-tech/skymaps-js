// @ts-ignore
import d3 from '../libs/d3'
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
import { getNadir, getZenith } from '../utils'
import {
  clip,
  constName,
  dsoDisplay,
  dsoName,
  dsoSymbol,
  getPlanet,
  gridOrientation,
  planetSize,
  planetSymbol,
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

export function drawMilkyWay (sm: Skymaps) {
  sm.ctx?.save()
  const style = sm.config.mw.style
  
  sm.container
    .selectAll(sm.parentElement + ' .mw')
    .each(function (d: Feature) {
      setStyle(sm, style)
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

export function drawConstellationBorders (sm: Skymaps) {
  sm.ctx?.save()
  
  sm.container
    .selectAll(sm.parentElement + ' .boundaryline')
    .each(function (d: Feature) {
      setStyle(sm, sm.config.constellations.boundStyle)
      sm.map(d)
      sm.ctx!.stroke()
    })
  
  sm.ctx!.setLineDash([])
  sm.ctx?.restore()
  
  drawOutline(sm)
}

export function drawConstellationLines (sm: Skymaps) {
  sm.ctx?.save()
  
  sm.container
    .selectAll(sm.parentElement + ' .constline')
    .each(function (d: Feature) {
      const props = d.properties as FeatureConstellationsProperties
      setStyleA(sm, props.rank, sm.config.constellations.lineStyle)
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
  
  sm.container
    .selectAll(sm.parentElement + ' .constname')
    .each(function (d: Feature) {
      const props = d.properties as FeatureConstellationsProperties
      const [b0, b1] = d.geometry.coordinates as number[]
      if (doClip && clip(a0, a1, b0, b1)) {
        setStyleA(sm, props.rank, sm.config.constellations.nameStyle)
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
  
  sm.container
    .selectAll(sm.parentElement + ' .star')
    .filter(function (d: Feature) {
      const props = d.properties as FeatureStarProperties
      const [b0, b1] = d.geometry.coordinates as number[]
      return doClip && props.mag <= sm.config.stars.limit && clip(a0, a1, b0, b1)
    })
    .each(function (d: Feature) {
      const props = d.properties as FeatureStarProperties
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
          // @ts-ignore
          sm.ctx!.fillText(starDesignation(sm, d.id), pt[0] + r, pt[1])
        }
        if (sm.config.stars.propername && props.mag <= sm.config.stars.propernameLimit * sm.drawParams.adapt) {
          setTextStyle(sm, sm.config.stars.propernameStyle)
          // @ts-ignore
          sm.ctx!.fillText(starPropername(sm, d.id), pt[0] - r, pt[1])
        }
      }
    })
  
  sm.ctx?.restore()
}

export function drawDSOs (sm: Skymaps) {
  sm.ctx?.save()
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  
  sm.container
    .selectAll(sm.parentElement + ' .dso')
    .each(function (d: Feature) {
      const props = d.properties as FeatureDSOProperties
      const [b0, b1] = d.geometry.coordinates as number[]
      if (doClip && dsoDisplay(sm, props, sm.config.dsos.limit) && clip(a0, a1, b0, b1)) {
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

export function drawPlanets (sm: Skymaps) {
  const dt = sm.date
  const o = sm.dataLoader.origin!(dt).spherical()
  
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
          setTextStyle(sm, sm.config.planets.nameStyle)
          sm.ctx!.fillStyle = sym.fill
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
    sm.drawComponents.horizon.origin(nadir)
    
    sm.ctx!.save()
    setStyle(sm, sm.config.horizon)
    sm.container
      .selectAll(sm.parentElement + ' .horizon')
      .datum(sm.drawComponents.horizon)
      .attr('d', sm.map)
    sm.ctx!.fill()
    if (sm.config.horizon.stroke) {
      sm.ctx!.stroke()
    }
    sm.ctx!.restore()
  }
}

export function drawDaylight (sm: Skymaps) {
  if (sm.date && sm.location && sm.drawComponents.daylight) {
    var sol = getPlanet(sm, 'sol', sm.date)
    if (sol) {
      let up = getZenith(sm.date, sm.location, sm.config.transform)
      // @ts-ignore
      let solpos = sol.ephemeris.pos
      let dist = d3.geo.distance(up, solpos)
      let pt = sm.mapGeoProjection(solpos)
      
      // @ts-ignore
      sm.drawComponents.daylight.origin(solpos)
      
      sm.ctx!.save()
      setSkyStyle(sm, dist, pt)
      sm.container
        .selectAll(sm.parentElement + ' .daylight')
        .datum(sm.drawComponents.daylight)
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
