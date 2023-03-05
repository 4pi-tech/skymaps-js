// @ts-ignore
import d3 from '../libs/d3'
import '../libs/d3.geo.zoom'
import '../libs/d3.geo.projection'
import { Feature, FeatureDSOProperties, FeatureStarProperties, Skymap } from '../types'
import { makeSymbol } from './symbols'
import * as constants from '../constants'

export function clip (sm: Skymap, coords: any) {
  return sm.projection!.clip && d3.geo.distance(sm.config.center, coords) > Math.PI / 2 ? 0 : 1
}

export function setStyle (sm: Skymap, s: any) {
  sm.ctx!.fillStyle = s.fill || null
  sm.ctx!.strokeStyle = s.stroke || null
  sm.ctx!.lineWidth = s.width || null
  sm.ctx!.globalAlpha = s.opacity !== null ? s.opacity : 1
  sm.ctx!.font = s.font || null
  if ('dash' in s) {
    sm.ctx!.setLineDash(s.dash)
  } else {
    sm.ctx!.setLineDash([])
  }
  sm.ctx!.beginPath()
}

export function setTextStyle (sm: Skymap, s: any) {
  sm.ctx!.fillStyle = s.fill
  sm.ctx!.textAlign = s.align || 'left'
  sm.ctx!.textBaseline = s.baseline || 'bottom'
  sm.ctx!.globalAlpha = s.opacity !== null ? s.opacity : 1
  sm.ctx!.font = s.font
}

export function setStyleA (sm: Skymap, rank: number, s: any) {
  rank = rank || 1
  sm.ctx!.fillStyle = Array.isArray(s.fill) ? s.fill[rank - 1] : s.fill
  sm.ctx!.strokeStyle = Array.isArray(s.stroke) ? s.stroke[rank - 1] : s.stroke
  sm.ctx!.lineWidth = Array.isArray(s.width) ? s.width[rank - 1] : s.width
  sm.ctx!.globalAlpha = Array.isArray(s.opacity) ? s.opacity[rank - 1] : s.opacity
  sm.ctx!.font = Array.isArray(s.font) ? s.font[rank - 1] : s.font
  if ('dash' in s) {
    sm.ctx!.setLineDash(s.dash)
  } else {
    sm.ctx!.setLineDash([])
  }
  sm.ctx!.textAlign = s.align || 'left'
  sm.ctx!.textBaseline = s.baseline || 'bottom'
  sm.ctx!.beginPath()
}

export function dsoDisplay (sm: Skymap, prop: FeatureDSOProperties, limit: number) {
  return prop.mag === 999 && Math.sqrt(parseInt(prop.dim)) > limit || prop.mag !== 999 && prop.mag <= limit
}

export function dsoSymbol (sm: Skymap, prop: FeatureDSOProperties, pt: any) {
  const size = dsoSize(sm, prop) || 9
  const type = dsoShape(sm, prop.type)
  makeSymbol().type(type).size(size).position(pt)(sm.ctx!)
  return Math.sqrt(size) / 2
}

export function dsoShape (sm: Skymap, type?: string) {
  return (!type || !(type in sm.config.dsos.symbols)) ? 'circle' : sm.config.dsos.symbols[type].shape
}

export function dsoSize (sm: Skymap, prop: FeatureDSOProperties) {
  if (!prop.mag || prop.mag === 999) {
    return Math.pow(parseInt(prop.dim) * sm.drawParams.dsobase * sm.drawParams.adapt / 7, 0.5)
  } else {
    return Math.pow(2 * sm.drawParams.dsobase * sm.drawParams.adapt - prop.mag, sm.drawParams.dsoexp)
  }
}

export function dsoName (sm: Skymap, d: Feature) {
  const lang = sm.config.dsos.namesType
  const id = d.id
  const props = d.properties as FeatureDSOProperties
  if (lang === 'desig' || !(id in sm.dataLoader.data['dsonames']!)) {
    return props.desig
  }
  // @ts-ignore
  return lang in sm.dataLoader.data['dsonames']![id] ? sm.dataLoader.data['dsonames'][id][lang] : props.desig
}

export function starDesignation (sm: Skymap, id: string) {
  // @ts-ignore
  const data = sm.dataLoader.data['starnames'][id]
  return data ? data[sm.config.stars.designationType] : ''
}

export function starPropername (sm: Skymap, id: string) {
  const lang = sm.config.stars.propernameType
  // @ts-ignore
  const data = sm.dataLoader.data['starnames'][id]
  return (data) ? (lang in data ? data[lang] : data) : ''
}

export function starSize (sm: Skymap, props: FeatureStarProperties) {
  if (props.mag === null) return 0.1
  var r = sm.config.stars.size * sm.drawParams.adapt * Math.exp(sm.config.stars.exponent * (props.mag + 2))
  return Math.max(r, 0.1)
}

export function starColor (sm: Skymap, props: FeatureStarProperties) {
  var bv = props.bv
  if (!sm.config.stars.colors || isNaN(bv)) {
    // @ts-ignore
    return sm.config.stars.style.fill
  }
  return constants.BVCOLOR(bv)
}

export function constName (sm: Skymap, d: Feature) {
  // @ts-ignore
  return d.properties[sm.config.constellations.namesType] || ''
}

export function planetSize (sm: Skymap, d: any) {
  var mag = d.mag
  if (mag === null) return 2
  var r = 4 * sm.drawParams.adapt * Math.exp(-0.05 * (mag + 2))
  return Math.max(r, 2)
}

export function planetSymbol (sm: Skymap, s: string) {
  const size = Math.round(sm.drawParams.adapt * parseFloat(s.replace(/(^\D*)(\d+)(\D.+$)/i, '$2')))
  return s.replace(/(^\D*)(\d+)(\D.+$)/i, '$1' + size + '$3')
}

export function gridOrientation (sm: Skymap, pos: number[], orient: string) {
  let o = orient.split('')
  let h: CanvasTextAlign = 'center'
  let v: CanvasTextBaseline = 'middle'
  for (let i = o.length - 1; i >= 0; i--) {
    switch (o[i]) {
      case 'N':
        v = 'bottom'
        break
      case 'S':
        v = 'top'
        break
      case 'E':
        h = 'left'
        pos[0] += 2
        break
      case 'W':
        h = 'right'
        pos[0] -= 2
        break
    }
  }
  sm.ctx!.textAlign = h
  sm.ctx!.textBaseline = v
  return pos
}
