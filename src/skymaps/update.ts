// @ts-ignore
import d3 from './libs/d3'
import './libs/d3.geo.zoom'
import './libs/d3.geo.projection'
import * as constants from './constants'
import { expRound, getAngles, interpolateAngle } from './utils'
import { RotationUpdatedConfig, Skymap } from './types'

function makeGeoProjection (projectionKey: string, projectionArg: number | null) {
  let raw: any, forward: any

  if (projectionArg !== null) {
    raw = d3.geo[projectionKey].raw(projectionArg)
  } else {
    raw = d3.geo[projectionKey].raw
  }

  forward = function (lambda: number, phi: number) {
    return raw(-lambda, phi)
  }

  forward.invert = function (x: number, y: number) {
    try {
      const coords = raw.invert(x, y)
      coords[0] = coords && -coords[0]
      return coords
    } catch (e) {
      console.log(e)
    }
  }

  return d3.geo.projection(forward)
}

export function updateInteraction (sm: Skymap) {
  if (sm.config.interactive && (!sm.geoZoom || !sm.parentElement)) {
    throw new Error('You must init parentElement and geoZoom first.')
  }
  if (sm.config.interactive) {
    sm.canvas.call(sm.geoZoom)
    d3.select(sm.parentElement)
      .on('dblclick', function () {
        sm.zoomBy(1.5625)
        return false
      })
  } else {
    sm.canvas.attr('style', 'cursor: default!important')
  }
  d3.select(window).on('resize', () => resizeAndRedraw(sm))
}


export function updateProjection (sm: Skymap) {
  sm.projection = constants.PROJECTIONS[sm.config.projection]
  sm.mapGeoProjection = makeGeoProjection(sm.config.projection, sm.projection.arg).rotate([0, 0, 0])
  sm.map = d3.geo.path().projection(sm.mapGeoProjection).context(sm.ctx)
  sm.geoZoom = d3.geo.zoom().projection(sm.mapGeoProjection).on('zoom.redraw', sm.redraw)
}

export function updateTransformation (sm: Skymap) {
  let rotation: number[] = []
  if (sm.config.follow === 'center' && 'center' in sm.config) {
    rotation = getAngles(sm.config.center)
  } else if (sm.config.follow === 'zenith') {
    rotation = getAngles(sm.zenith)
  }
  if (rotation) {
    sm.mapGeoProjection.rotate(rotation)
  }
}

// ----- SIZES ---

export function refreshSizes (sm: Skymap) {
  const parent = document.getElementById(sm.config.container)
  if (!parent) {
    throw new Error(`A parent could not be find with ID ${sm.config.container}.`)
  }

  // const ratio = sm.projection?.ratio || 2 // default ratio

  const { height, width } = parent!.getBoundingClientRect()
  // if (width < ratio * height) {
  sm.setup.container.w = width
  sm.setup.container.h = height // Math.round(width / ratio)
  sm.setup.canvas.w = width + sm.config.background.thickness
  sm.setup.canvas.h = height + sm.config.background.thickness
  // } else {
  //   sm.setup.container.h = height
  //   sm.setup.container.w = Math.round(height * ratio)
  //   sm.setup.canvas.h = height + sm.config.background.thickness
  //   sm.setup.canvas.w = Math.round(sm.setup.canvas.h * ratio)
  // }

  sm.setup.canvas.top = sm.config.keepOnTop ? 0 : Math.max(0, (height - Math.max(height, width)) / 2)
  sm.setup.canvas.left = 0 //Math.max(0, (width - height * ratio) / 2)

  sm.setup.scale = (sm.projection ? sm.projection!.scale : 1) * sm.setup.container.w / 1024
  sm.setup.pixelRatio = window.devicePixelRatio || 1
}

export function resizeCanvas (sm: Skymap) {
  refreshSizes(sm)

  sm.canvas
    .style('top', sm.setup.canvas.top + 'px')
    .style('left', sm.setup.canvas.left + 'px')
    .style('width', sm.setup.canvas.w + 'px')
    .style('height', sm.setup.canvas.h + 'px')
    .attr('width', sm.setup.canvas.w * sm.setup.pixelRatio)
    .attr('height', sm.setup.canvas.h * sm.setup.pixelRatio)

  sm.ctx!.setTransform(sm.setup.pixelRatio, 0, 0, sm.setup.pixelRatio, 0, 0)

  sm.mapGeoProjection
    .translate([sm.setup.canvas.w / 2, sm.setup.canvas.h / 2])
    .scale(sm.setup.scale * sm.setup.zoom.level)
    .clipAngle(sm.projection!.clip ? 90 : null)

  sm.geoZoom
    .scaleExtent([sm.setup.scale * 0.5, sm.setup.scale * sm.setup.zoom.extent])
    .scale(sm.setup.scale * sm.setup.zoom.level)
}

export function resizeAndRedraw (sm: Skymap) {
  resizeCanvas(sm)
  sm.redraw()
}


export function rotate (sm: Skymap, newConfig: RotationUpdatedConfig) {
  const originalCenter = sm.config.center || [0, 0, 0]
  const originalRotation = sm.mapGeoProjection.rotate()
  const originalScale = sm.mapGeoProjection.scale()
  const oof = sm.config.orientationfixed

  let keep = false
  if (expRound(originalRotation[1], 1) === -expRound(newConfig.center[1], 1)) {
    keep = true // keep latitude fixed if equal
  }

  // Applying newConfig on top of existing one.
  sm.config = { ...sm.config, ...newConfig }
  const d = expRound(d3.geo.distance(originalCenter, sm.config.center), 2)
  const o = d3.geo.distance([originalCenter[2], 0], [sm.config.center![2], 0])

  if ((d < constants.ANIMDISTANCE && o < constants.ANIMDISTANCE) || sm.config.disableAnimations) {
    const rotation = getAngles(sm.config.center)
    sm.mapGeoProjection.rotate(rotation)
    sm.redraw()
    return 0
  }

  let interval = constants.ANIMINTERVAL_R
  let cTween: any = null
  let zTween: any = null
  let oTween: any = null

  const scale = sm.projection!.scale * sm.setup.container.w / 1024

  // Zoom interpolator
  if (originalScale > scale * constants.ANIMSCALE) {
    zTween = d3.interpolateNumber(originalScale, scale)
  } else {
    zTween = () => originalScale
  }
  // Orientation interpolator
  if (o === 0) {
    oTween = () => originalRotation[2]
  } else {
    oTween = interpolateAngle(originalCenter[2], sm.config.center[2])
  }
  if (d > 3.14) {
    sm.config.center[0] -= 0.01 //180deg turn doesn't work well
  }
  sm.config.orientationfixed = false
  // Rotation interpolator
  if (d === 0) {
    cTween = () => sm.config.center
  } else {
    cTween = d3.geo.interpolate(originalCenter, sm.config.center)
  }

  interval = (d !== 0) ? interval * d : interval * o // duration scaled by ang. distance

  d3.select({})
    .transition()
    .duration(interval)
    .tween('center', function () {
      return async function (t: any) {
        var c = getAngles(cTween(t))
        c[2] = oTween(t)
        const z = t < 0.5 ? zTween(t) : zTween(1 - t)
        if (keep) {
          c[1] = originalRotation[1]
        }
        sm.mapGeoProjection.scale(z)
        sm.mapGeoProjection.rotate(c)
        sm.redraw()
      }
    })
  // .transition()
  // .duration(0)
  // .tween('center', async function () {
  //   const rotation = getAngles(sm.config.center)
  //   sm.mapGeoProjection.rotate(rotation)
  //   await sm.redraw()
  // })
  // Keeping the block above has multiple bad effects:
  // It draws a second time at the end, which makes line more fat
  // It triggers some error in the console, as if a call to a Tweens was going beyond index
  // It prevents (maybe because of the error just above) the next animation!

  sm.config.orientationfixed = oof

  return interval
}

export function zoomToScale (sm: Skymap, scale: number, disableAnimation?: boolean) {
  const ext = sm.geoZoom.scaleExtent()
  const sc0 = sm.mapGeoProjection.scale()
  const sc1 = Math.min(Math.max(ext[0], scale), ext[1])

  if (sm.config.disableAnimations || disableAnimation) {
    sm.mapGeoProjection.scale(sc1)
    sm.geoZoom.scale(sc1)
    sm.redraw()
    return 0
  }

  const interval = constants.ANIMINTERVAL_Z * Math.sqrt(Math.abs(1 - scale / sc0))
  var zTween = d3.interpolateNumber(sc0, sc1)
  d3.select({})
    .transition()
    .duration(interval)
    .tween('scale', function () {
      return function (t: number) {
        var z = zTween(t)
        sm.mapGeoProjection.scale(z)
        sm.redraw()
      }
    })
  //     .transition()
  //     .duration(0)
  //     .tween('scale', async function () {
  //       sm.geoZoom.scale(sc1)
  //       await sm.redraw()
  //     })
  // // Keeping the block above has multiple bad effects:
  // It draws a second time at the end, which makes line more fat
  // It triggers some error in the console, as if a call to a Tweens was going beyond index
  // It prevents (maybe because of the error just above) the next animation!

  return interval
}
