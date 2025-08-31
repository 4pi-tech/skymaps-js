import {
  Feature,
  FeatureCustomLineProperties,
  FeatureCustomPointProperties,
  GeometryMultiLineString,
  Skymaps
} from '../types'
import { transformData } from '../data'
import { prepareCustomDrawing } from './preparation'
import { clip } from './helpers'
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

export function drawCustomPoints (sm: Skymaps) {
  clearClassesDrawing(sm, ['custompoints',])
  
  const formattedPointData = transformData(sm.config.transform, sm.customData.points || [])
  prepareCustomDrawing(sm, '.cpoints', 'custompoints', formattedPointData)
  
  const defaultStyle = { fillStyle: 'transparent', lineWidth: 1, strokeStyle: 'red' }
  const defaultCapsuleStyle = { fillStyle: 'rgba(255, 255, 255, 0.7)', opacity: 0.5, strokeStyle: 'lightgray' }
  const defaultTextStyle = {
    textAlign: 'center',
    fillStyle: 'black',
    font: '15px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif',
  }
  
  const doClip = sm.projection!.clip
  const [a0, a1] = sm.config.center
  
  sm.ctx?.save()
  sm.container
    .selectAll(sm.parentElement + ' .custompoints')
    .each(function (d: Feature) {
      const [b0, b1] = d.geometry.coordinates as number[]
      
      if (doClip && clip(a0, a1, b0, b1)) {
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
        
        const [w, h] = [sm.ctx!.measureText(props.name).width, 20]
        drawCapsule(sm.ctx!, pt[0] - w / 2, pt[1] - dim * 3 - 10, w, h, 3, defaultCapsuleStyle)
        drawCapsuleText(sm.ctx!, pt[0], pt[1] + h - 19 - dim * 3, props.name, defaultTextStyle)
      }
    })
  
  sm.ctx?.restore()
}

export function drawCustomLines (sm: Skymaps) {
  clearClassesDrawing(sm, ['customlines'])
  
  const formattedLinesData = transformData(sm.config.transform, sm.customData.lines || [])
  prepareCustomDrawing(sm, '.clines', 'customlines', formattedLinesData)
  
  const defaultStyle = { fillStyle: 'yellow', lineWidth: 3, strokeStyle: 'yellow' }
  const defaultTextStyle = { textAlign: 'center', fillStyle: 'black' }
  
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
      
      const geom = d.geometry as GeometryMultiLineString
      geom.coordinates.forEach((coords: number[][]) => {
        coords.forEach((c, index) => {
          const [b0, b1] = c
          if (doClip && clip(a0, a1, b0, b1)) {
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
      
      // --- labels
      
      const labelOptions = { ...defaultStyle, ...props.style }
      for (const key of Object.keys(labelOptions)) {
        // @ts-ignore
        sm.ctx![key] = labelOptions[key]
      }
      
      const shift = -12
      
      props.labels.forEach(label => {
        const [b0, b1] = label.coordinates
        if (doClip && clip(a0, a1, b0, b1)) {
          const pt = sm.mapGeoProjection(label.coordinates)
          
          sm.ctx!.beginPath()
          sm.ctx!.moveTo(pt[0], pt[1])
          sm.ctx!.lineTo(pt[0] + shift, pt[1])
          sm.ctx!.stroke()
          
          const [w, h] = [sm.ctx!.measureText(label.text).width + 4, 14]
          drawCapsule(sm.ctx!, pt[0] - w - 10 + shift, pt[1] - 10, w + 8, h, 3, { strokeStyle: 'white' })
          drawCapsuleText(sm.ctx!, pt[0] - w / 2 - 4 + shift, pt[1] + h - 14, label.text, defaultTextStyle)
        }
      })
      
    })
  
  sm.ctx?.restore()
}
