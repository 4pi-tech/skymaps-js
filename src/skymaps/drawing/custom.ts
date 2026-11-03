import {
  Feature,
  FeatureCustomLineProperties,
  FeatureCustomPointProperties,
  GeometryMultiLineString,
  Skymaps
} from '../types'
import { transformData } from '../data'
import { prepareCustomDrawing } from './preparation'
import { getContrastTextColor, inView } from './helpers'
import { clearClassesDrawing } from './clears'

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

type LineIconCacheRecord = {
  image: HTMLImageElement
  ready: boolean
  error: boolean
  redraw?: () => void
}

const MAX_ICON_CACHE_SIZE = 100
const lineIconCache = new Map<string, LineIconCacheRecord>()

function getCustomLineIcon (sm: Skymaps, src: string): HTMLImageElement | null {
  if (!src || typeof Image === 'undefined') {
    return null
  }
  let record = lineIconCache.get(src)
  if (!record) {
    const image = new Image()
    record = { image, ready: false, error: false, redraw: () => sm.redraw() }
    image.onload = () => {
      record!.ready = true
      record!.redraw?.()
      record!.redraw = undefined // release sm reference once the redraw has fired
    }
    image.onerror = () => {
      record!.error = true
      record!.redraw = undefined // release sm reference on error too
    }
    image.src = src
    if (lineIconCache.size >= MAX_ICON_CACHE_SIZE) {
      // evict oldest entry (Map preserves insertion order)
      lineIconCache.delete(lineIconCache.keys().next().value!)
    }
    lineIconCache.set(src, record)
  } else if (!record.redraw && !record.ready && !record.error) {
    record.redraw = () => sm.redraw()
  }
  return record.ready && !record.error ? record.image : null
}

export function drawCustomPoints (sm: Skymaps) {
  clearClassesDrawing(sm, ['custompoints',])
  
  const formattedPointData = transformData(sm.config.transform, sm.customData.points || [])
  prepareCustomDrawing(sm, '.cpoints', 'custompoints', formattedPointData)
  
  const defaultStyle = sm.config.customPoints.markerStyle
  const defaultCapsuleStyle = sm.config.customPoints.capsuleStyle
  const defaultTextStyle = sm.config.customPoints.textStyle
  const labelHeight = sm.config.customPoints.labelHeight
  const labelPaddingX = sm.config.customPoints.labelPaddingX
  const labelOffsetY = sm.config.customPoints.labelOffsetY
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  
  sm.ctx?.save()
  sm.container
    .selectAll(sm.parentElement + ' .custompoints')
    .each(function (d: Feature) {
      const [b0, b1] = d.geometry.coordinates as number[]
      
      if (inView(doClip, a0, a1, b0, b1)) {
        const props = d.properties as FeatureCustomPointProperties
        const options = { ...defaultStyle, ...props.style }
        for (const key of Object.keys(options)) {
          // @ts-ignore
          sm.ctx![key] = options[key]
        }
        const pt = sm.mapGeoProjection(d.geometry.coordinates)
        
        const dim = props.dim || 6
        
        sm.ctx!.beginPath()
        sm.ctx!.arc(pt[0], pt[1], dim, 0, 2 * Math.PI)
        sm.ctx!.stroke()
        sm.ctx!.closePath()
        sm.ctx!.fill()
        
        sm.ctx!.beginPath()
        sm.ctx!.moveTo(pt[0], pt[1] + dim)
        sm.ctx!.lineTo(pt[0], pt[1] - dim)
        sm.ctx!.moveTo(pt[0] - dim, pt[1])
        sm.ctx!.lineTo(pt[0] + dim, pt[1])
        sm.ctx!.stroke()
        
        // A point that carries its own colour (a host's target) gets a solid
        // capsule in that colour, whatever the theme: the label must stand out
        // from the star field and say which target it is. Theme styling stays
        // for anonymous points.
        const style = (props.style || {}) as { strokeStyle?: string, fillStyle?: string }
        const targetColor = style.strokeStyle || (style.fillStyle !== 'transparent' ? style.fillStyle : undefined)
        const capsuleStyle = targetColor
          ? { ...defaultCapsuleStyle, fillStyle: targetColor, strokeStyle: getContrastTextColor(targetColor, 'rgba(0,0,0,0.55)', 'rgba(255,255,255,0.7)'), globalAlpha: 1 }
          : defaultCapsuleStyle
        const textStyle = targetColor
          ? { ...defaultTextStyle, fillStyle: getContrastTextColor(targetColor) }
          : defaultTextStyle
        sm.ctx!.font = defaultTextStyle.font
        const w = sm.ctx!.measureText(props.name).width + labelPaddingX * 2
        const h = labelHeight
        const capsuleY = pt[1] - dim * 3 - labelOffsetY
        drawCapsule(sm.ctx!, pt[0] - w / 2, capsuleY, w, h, 3, capsuleStyle)
        drawCapsuleText(sm.ctx!, pt[0], capsuleY + h / 2, props.name, textStyle)
      }
    })
  
  sm.ctx?.restore()
}

export function drawCustomLines (sm: Skymaps) {
  clearClassesDrawing(sm, ['customlines'])
  
  const formattedLinesData = transformData(sm.config.transform, sm.customData.lines || [])
  prepareCustomDrawing(sm, '.clines', 'customlines', formattedLinesData)
  
  const defaultStyle = sm.config.customLines.style
  const defaultCapsuleStyle = sm.config.customLines.capsuleStyle
  const defaultTextStyle = sm.config.customLines.textStyle
  const labelHeight = sm.config.customLines.labelHeight
  const labelPaddingX = sm.config.customLines.labelPaddingX
  const labelShiftX = sm.config.customLines.labelShiftX
  const labelShiftY = sm.config.customLines.labelShiftY
  const defaultIcon = sm.config.customLines.icon
  
  sm.ctx?.save()
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  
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
      if (Array.isArray((props.style as any)?.dash)) {
        sm.ctx!.setLineDash((props.style as any).dash)
      } else {
        sm.ctx!.setLineDash([])
      }
      
      const geom = d.geometry as GeometryMultiLineString
      geom.coordinates.forEach((coords: number[][]) => {
        coords.forEach((c, index) => {
          const [b0, b1] = c
          if (inView(doClip, a0, a1, b0, b1)) {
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
      sm.ctx!.setLineDash([])
      
      // --- labels
      
      const labelOptions = {
        ...defaultStyle,
        ...props.style,
        lineWidth: Math.max(1, Number(defaultStyle.lineWidth || 2) * 0.55),
        shadowBlur: 0,
        shadowOffsetX: 0,
        shadowOffsetY: 0
      }
      for (const key of Object.keys(labelOptions)) {
        // @ts-ignore
        sm.ctx![key] = labelOptions[key]
      }
      const shift = labelShiftX
      const iconImage = defaultIcon.show ? getCustomLineIcon(sm, defaultIcon.src) : null
      
      props.labels.forEach(label => {
        const [b0, b1] = label.coordinates
        if (inView(doClip, a0, a1, b0, b1)) {
          const pt = sm.mapGeoProjection(label.coordinates)
          
          sm.ctx!.beginPath()
          sm.ctx!.moveTo(pt[0], pt[1])
          sm.ctx!.lineTo(pt[0] + shift, pt[1])
          sm.ctx!.stroke()

          sm.ctx!.font = defaultTextStyle.font
          const textWidth = sm.ctx!.measureText(label.text).width
          const iconSpan = iconImage ? defaultIcon.size + defaultIcon.gap : 0
          const w = textWidth + labelPaddingX * 2 + iconSpan
          const h = labelHeight
          const anchorX = pt[0] + shift
          const capsuleX = anchorX - w - 6
          const capsuleY = pt[1] - labelShiftY
          drawCapsule(sm.ctx!, capsuleX, capsuleY, w, h, 3, defaultCapsuleStyle)

          if (iconImage) {
            sm.ctx!.save()
            sm.ctx!.globalAlpha = defaultIcon.opacity
            sm.ctx!.drawImage(
              iconImage,
              capsuleX + labelPaddingX,
              capsuleY + Math.max(0, (h - defaultIcon.size) / 2),
              defaultIcon.size,
              defaultIcon.size
            )
            sm.ctx!.restore()
          }

          const textX = capsuleX + labelPaddingX + iconSpan + textWidth / 2
          drawCapsuleText(sm.ctx!, textX, capsuleY + h / 2, label.text, defaultTextStyle)
        }
      })
      
    })
  
  sm.ctx?.restore()
}
