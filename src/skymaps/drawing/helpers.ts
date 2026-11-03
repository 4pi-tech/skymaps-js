import { interpolateLab } from 'd3-interpolate'
import { Config, Feature, FeatureDSOProperties, FeatureStarProperties, Skymaps } from '../types'
import { makeSymbol } from './symbols'
import * as constants from '../constants'

const d3_radians = Math.PI / 180

// Host-facing size knobs are intentionally limited to a short range so a slider
// can never make a layer disappear or overwhelm the chart.
const SCALE_MIN = 0.6
const SCALE_MAX = 1.6

export function clampScale (value: number | undefined | null, min = SCALE_MIN, max = SCALE_MAX): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : 1
  return Math.min(max, Math.max(min, n))
}

// Multiply the leading "<number>px" of a CSS font string by `factor` (e.g. 'bold 14px ...').
export function scaleFontSize (font: string, factor: number): string {
  if (!font || factor === 1) return font
  return font.replace(/(\d+(?:\.\d+)?)px/, (_m, n) => `${+(parseFloat(n) * factor).toFixed(2)}px`)
}

function slightlyFasterDistance (a0: number, a1: number, b0: number, b1: number) {
  var DeltaLambda = (b0 - a0) * d3_radians
  var Phi0 = a1 * d3_radians, Phi1 = b1 * d3_radians
  
  var sinDeltaLambda = Math.sin(DeltaLambda), cosDeltaLambda = Math.cos(DeltaLambda)
  var sinPhi0 = Math.sin(Phi0), cosPhi0 = Math.cos(Phi0)
  var sinPhi1 = Math.sin(Phi1), cosPhi1 = Math.cos(Phi1)
  
  // Precompute terms
  var term1 = cosPhi1 * sinDeltaLambda
  var term2 = cosPhi0 * sinPhi1 - sinPhi0 * cosPhi1 * cosDeltaLambda
  
  // Return final result
  return Math.atan2(Math.sqrt(term1 * term1 + term2 * term2), sinPhi0 * sinPhi1 + cosPhi0 * cosPhi1 * cosDeltaLambda)
}

export function clip (a0: number, a1: number, b0: number, b1: number) {
  return slightlyFasterDistance(a0, a1, b0, b1) > Math.PI / 2 ? 0 : 1
}

/**
 * Whether a point at (b0, b1) is to be drawn around the centre (a0, a1). A
 * projection that clips (`clip: true` in PROJECTIONS) shows one hemisphere, so
 * a point farther than 90° from the centre is hidden; any other projection
 * shows the whole sphere, every point included.
 */
export function inView (doClip: boolean | undefined, a0: number, a1: number, b0: number, b1: number) {
  return !doClip || clip(a0, a1, b0, b1) === 1
}

export function setStyle (sm: Skymaps, s: any) {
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

export function setTextStyle (sm: Skymaps, s: any) {
  sm.ctx!.fillStyle = s.fill
  sm.ctx!.textAlign = s.align || 'left'
  sm.ctx!.textBaseline = s.baseline || 'bottom'
  sm.ctx!.globalAlpha = s.opacity !== null ? s.opacity : 1
  sm.ctx!.font = s.font
}

export function setStyleA (sm: Skymaps, rank: number, s: any) {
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

export function setSkyStyle (sm: Skymaps, dist: number, pt: [number, number]) {
  var factor, color1, color2, color3,
    upper = 1.36,
    lower = 1.885
  
  if (dist > lower) {
    sm.ctx!.fillStyle = 'transparent'
    sm.ctx!.globalAlpha = 0
    return
  }
  
  if (dist <= upper) {
    color1 = '#daf1fa'
    color2 = '#93d7f0'
    color3 = '#57c0e8'
    factor = -(upper - dist) / 10
  } else {
    factor = (dist - upper) / (lower - upper)
    color1 = interpolateLab('#daf1fa', '#e8c866')(factor)
    color2 = interpolateLab('#93c7d0', '#ff854a')(factor)
    color3 = interpolateLab('#57b0c8', '#6caae2')(factor)
  }
  var grad = sm.ctx!.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], 300)
  grad.addColorStop(0, color1)
  grad.addColorStop(0.2 + 0.4 * factor, color2)
  grad.addColorStop(1, color3)
  sm.ctx!.fillStyle = grad
  sm.ctx!.globalAlpha = 0.9 * (1 - getSkyTransparency(factor, 1.4))
}

function getSkyTransparency (t: number, a: number) {
  return (Math.pow(Math.E, t * a) - 1) / (Math.pow(Math.E, a) - 1)
}

export function dsoDisplay (sm: Skymaps, prop: FeatureDSOProperties, limit: number) {
  return prop.mag === 999 && Math.sqrt(parseInt(prop.dim)) > limit || prop.mag !== 999 && prop.mag <= limit
}

export function dsoSymbol (sm: Skymaps, prop: FeatureDSOProperties, pt: any) {
  const size = dsoSize(sm, prop) || 9
  const type = dsoShape(sm, prop.type)
  makeSymbol().type(type).size(size).position(pt)(sm.ctx!)
  return Math.sqrt(size) / 2
}

export function dsoShape (sm: Skymaps, type?: string) {
  return (!type || !(type in sm.config.dsos.symbols)) ? 'circle' : sm.config.dsos.symbols[type].shape
}

export function dsoSize (sm: Skymaps, prop: FeatureDSOProperties) {
  const scale = clampScale(sm.config.dsos.scale)
  if (!prop.mag || prop.mag === 999) {
    return scale * Math.pow(parseInt(prop.dim) * sm.drawParams.dsobase * sm.drawParams.adapt / 7, 0.5)
  } else {
    return scale * Math.pow(2 * sm.drawParams.dsobase * sm.drawParams.adapt - prop.mag, sm.drawParams.dsoexp)
  }
}

export function dsoName (sm: Skymaps, d: Feature) {
  const lang = sm.config.dsos.namesType
  const id = d.id
  const props = d.properties as FeatureDSOProperties
  const dsonames = (sm.dataLoader.data as Record<string, Record<string, Record<string, string>>>)['dsonames']
  if (!dsonames || lang === 'desig' || typeof id !== 'string' || !(id in dsonames)) {
    return props.desig
  }
  return lang in dsonames[id] ? dsonames[id][lang] : props.desig
}

export function starDesignation (sm: Skymaps, id: string) {
  // @ts-ignore
  const data = sm.dataLoader.data['starnames'][id]
  return data ? data[sm.config.stars.designationType] : ''
}

export function starPropername (sm: Skymaps, id: string) {
  const lang = sm.config.stars.propernameType
  // @ts-ignore
  const data = sm.dataLoader.data['starnames'][id]
  return (data) ? (lang in data ? data[lang] : data) : ''
}

export function starSize (sm: Skymaps, props: FeatureStarProperties) {
  if (props.mag === null) return 0.1
  const scale = clampScale(sm.config.stars.scale)
  var r = scale * sm.config.stars.size * sm.drawParams.adapt * Math.exp(sm.config.stars.exponent * (props.mag + 2))
  return Math.max(r, 0.1)
}


const invertHexLightCache = new Map<string, string>()

export function invertHexLight (hex: string, minLightness = 0.6) {
  const cacheKey = hex + ':' + minLightness
  const cached = invertHexLightCache.get(cacheKey)
  if (cached !== undefined) return cached
  hex = hex.replace(/^#/, '')
  if (hex.length === 3) {
    hex = hex.split('').map(x => x + x).join('')
  }
  
  let r = 255 - parseInt(hex.substring(0, 2), 16)
  let g = 255 - parseInt(hex.substring(2, 4), 16)
  let b = 255 - parseInt(hex.substring(4, 6), 16)
  
  // Convert to HSL
  const toHsl = (r: number, g: number, b: number) => {
    r /= 255
    g /= 255
    b /= 255
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    let [h, s, l] = [(max + min) / 2, (max + min) / 2, (max + min) / 2]
    if (max === min) {
      h = s = 0
    } else {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }
    return [h * 360, s, l]
  }
  
  const toRgb = (h: number, s: number, l: number) => {
    let r, g, b
    h /= 360
    if (s === 0) {
      r = g = b = l // gray
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1
        if (t > 1) t -= 1
        if (t < 1 / 6) return p + (q - p) * 6 * t
        if (t < 1 / 2) return q
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
        return p
      }
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s
      const p = 2 * l - q
      r = hue2rgb(p, q, h + 1 / 3)
      g = hue2rgb(p, q, h)
      b = hue2rgb(p, q, h - 1 / 3)
    }
    return [
      Math.round(r * 255),
      Math.round(g * 255),
      Math.round(b * 255),
    ]
  }
  
  let [h, s, l] = toHsl(r, g, b)
  
  // Ensure minimum lightness
  if (l < minLightness) l = minLightness;
  
  [r, g, b] = toRgb(h, s, l)

  const result = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')
  invertHexLightCache.set(cacheKey, result)
  return result
}


export function starColor (sm: Skymaps, props: FeatureStarProperties) {
  var bv = props.bv
  if (!sm.config.stars.colors || isNaN(bv)) {
    // @ts-ignore
    return sm.config.stars.style.fill
  }
  return invertHexLight(constants.BVCOLOR(bv))
}

export function constName (sm: Skymaps, d: Feature) {
  // @ts-ignore
  return d.properties[sm.config.constellations.namesType] || ''
}

export function planetSize (sm: Skymaps, d: any) {
  var mag = d.mag
  if (mag === null) return 2
  var r = 4 * sm.drawParams.adapt * Math.exp(-0.05 * (mag + 2))
  return Math.max(r, 2)
}

export function planetSymbol (sm: Skymaps, s: string) {
  const size = Math.round(sm.drawParams.adapt * parseFloat(s.replace(/(^\D*)(\d+)(\D.+$)/i, '$2')))
  return s.replace(/(^\D*)(\d+)(\D.+$)/i, '$1' + size + '$3')
}

export function gridOrientation (sm: Skymaps, pos: number[], orient: string) {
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

export function getGridValues (type: string, loc: any, config: Config) {
  if (!loc) {
    return []
  }
  if (!Array.isArray(loc)) {
    loc = [loc]
  }
  let lines: any[] = []
  //center, outline, values
  for (var i = 0; i < loc.length; i++) {
    switch (loc[i]) {
      case 'center':
        if (type === 'lat')
          lines = lines.concat(getLine(type, config.center[0], 'N', config.transform))
        else
          lines = lines.concat(getLine(type, config.center[1], 'S', config.transform))
        break
      case 'outline':
        if (type === 'lon') {
          lines = lines.concat(getLine(type, config.center[1] - 89.99, 'S', config.transform))
          lines = lines.concat(getLine(type, config.center[1] + 89.99, 'N', config.transform))
        } else {
          // TODO: hemi
          lines = lines.concat(getLine(type, config.center[0] - 179.99, 'E', config.transform))
          lines = lines.concat(getLine(type, config.center[0] + 179.99, 'W', config.transform))
        }
        break
      default:
        if (Number.isFinite(loc[i])) {
          if (type === 'lat')
            lines = lines.concat(getLine(type, loc[i], 'N', config.transform))
          else
            lines = lines.concat(getLine(type, loc[i], 'S', config.transform))
          break
        }
    }
  }
  //return [{coordinates, value, orientation}, ...]
  return jsonGridValues(lines)
}

function jsonGridValues (lines: any[]) {
  let res = []
  for (let i = 0; i < lines.length; i++) {
    let f = { type: 'Feature', 'id': i, properties: {}, geometry: { type: 'Point' } }
    // @ts-ignore
    f.properties.value = lines[i].value
    // @ts-ignore
    f.properties.orientation = lines[i].orientation
    // @ts-ignore
    f.geometry.coordinates = lines[i].coordinates
    res.push(f)
  }
  return res
}

// @ts-ignore
function getLine (type: string, loc, orient, transform: string) {
  var min, max, step, val, coord,
    tp = type,
    res = [],
    lr = loc
  
  if (transform === 'equatorial' && tp === 'lon') {
    tp = 'ra'
  }
  
  if (tp === 'ra') {
    min = 0
    max = 23
    step = 1
  } else if (tp === 'lon') {
    min = 0
    max = 350
    step = 10
  } else {
    min = -80
    max = 80
    step = 10
  }
  
  for (var i = min; i <= max; i += step) {
    var o = orient
    if (tp === 'lat') {
      coord = [lr, i]
      val = i.toString() + '\u00b0'
      if (i < 0) {
        o += 'S'
      } else {
        o += 'N'
      }
    } else if (tp === 'ra') {
      coord = [i * 15, lr]
      val = i.toString() + '\u02b0'
    } else {
      coord = [i, lr]
      val = i.toString() + '\u00b0'
    }
    
    res.push({ coordinates: coord, value: val, orientation: o })
  }
  return res
}


export function getPlanet (sm: Skymaps, id: string, dt: Date) {
  if (!sm.dataLoader.origin) {
    return
  }
  
  var o = sm.dataLoader.origin(dt).spherical()
  let res = undefined
  
  sm.container.selectAll('.planet').each(function (d: Feature) {
    // @ts-ignore
    if (id === d.id() || id === d.id) {
      // @ts-ignore
      res = d(dt).equatorial(o)
    }
  })
  
  return res
}

/**
 * Black or white, whichever reads better on `color`. Only hex colours are
 * parsed (that is what hosts hand over for targets); anything else gets
 * the light-on-dark default.
 */
export function getContrastTextColor (color: string | undefined | null, dark = '#111111', light = '#ffffff'): string {
  if (!color) {
    return light
  }
  let hex = color.trim().replace(/^#/, '')
  if (hex.length === 3) {
    hex = hex.split('').map(x => x + x).join('')
  }
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return light
  }
  const channel = (i: number) => {
    const v = parseInt(hex.substring(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  }
  const luminance = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4)
  return luminance > 0.4 ? dark : light
}
