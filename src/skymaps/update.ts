import debounce from 'lodash/debounce'
import { interpolateNumber } from 'd3-interpolate'
import { geoDistance, geoInterpolate, geoPath } from 'd3-geo'
import * as d3Geo from 'd3-geo'
// @ts-ignore
import * as d3GeoProjection from 'd3-geo-projection'
import * as constants from './constants'
import { expRound, getAngles, getZenith, interpolateAngle } from './utils'
import { Skymaps } from './types'

const radians = Math.PI / 180
const degrees = 180 / Math.PI

type InteractionBindingState = {
  resizeHandler?: () => void
  dblclickHandler?: (event: MouseEvent) => void
  dblclickTarget?: HTMLElement | null
}

const interactionBindingState = new WeakMap<Skymaps, InteractionBindingState>()

function getInteractionBindingState (sm: Skymaps): InteractionBindingState {
  if (!interactionBindingState.has(sm)) {
    interactionBindingState.set(sm, {})
  }
  return interactionBindingState.get(sm)!
}

function scheduleRedraw (sm: Skymaps) {
  if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
    sm.redraw()
    return
  }
  if (sm.redrawFrameId !== null && sm.redrawFrameId !== undefined) {
    return
  }
  sm.redrawFrameId = window.requestAnimationFrame(() => {
    sm.redrawFrameId = null
    sm.redraw()
  })
}

function cancelTween (sm: Skymaps) {
  if (sm.tweenFrameId !== null && sm.tweenFrameId !== undefined) {
    window.cancelAnimationFrame(sm.tweenFrameId)
    sm.tweenFrameId = null
  }
}

function animate (sm: Skymaps, durationMs: number, onTick: (t: number) => void) {
  if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
    onTick(1)
    return
  }

  cancelTween(sm)

  if (!durationMs || durationMs <= 0) {
    onTick(1)
    return
  }

  const startedAt = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - startedAt) / durationMs)
    onTick(t)
    if (t < 1) {
      sm.tweenFrameId = window.requestAnimationFrame(step)
    } else {
      sm.tweenFrameId = null
    }
  }

  sm.tweenFrameId = window.requestAnimationFrame(step)
}

function toProjectionConstructorName (projectionKey: string) {
  return `geo${projectionKey.charAt(0).toUpperCase()}${projectionKey.slice(1)}`
}

function getProjectionConstructor (projectionKey: string): any {
  if (projectionKey === 'naturalEarth') {
    return (d3Geo as any).geoNaturalEarth1
  }
  if (projectionKey === 'quincuncial') {
    return (d3GeoProjection as any).geoPeirceQuincuncial
  }
  return (d3Geo as any)[toProjectionConstructorName(projectionKey)] || (d3GeoProjection as any)[toProjectionConstructorName(projectionKey)]
}

function applyProjectionArgument (projection: any, projectionKey: string, projectionArg: number) {
  const argInDegrees = projectionArg * degrees

  if (projectionKey === 'airy' && typeof projection.radius === 'function') {
    projection.radius(argInDegrees)
    return
  }
  if (['armadillo', 'bonne', 'craig', 'cylindricalEqualArea', 'cylindricalStereographic', 'loximuthal', 'rectangularPolyconic'].includes(projectionKey) && typeof projection.parallel === 'function') {
    projection.parallel(argInDegrees)
    return
  }
  if (['berghaus', 'healpix'].includes(projectionKey) && typeof projection.lobes === 'function') {
    projection.lobes(Math.max(1, Math.round(projectionArg)))
    return
  }
  if (projectionKey === 'hammer' && typeof projection.coefficient === 'function') {
    projection.coefficient(projectionArg)
    return
  }
  if (projectionKey === 'hill' && typeof projection.ratio === 'function') {
    projection.ratio(projectionArg)
    return
  }
  if (projectionKey === 'lagrange' && typeof projection.spacing === 'function') {
    projection.spacing(projectionArg)
    return
  }
}

function makeGeoProjection (projectionKey: string, projectionArg: number | null, flipEastWest: boolean = false) {
  let projection: any

  if (projectionKey === 'twoPointEquidistant') {
    const separationDegrees = (projectionArg ?? Math.PI / 2) * degrees
    const half = separationDegrees / 2
    projection = (d3GeoProjection as any).geoTwoPointEquidistant([-half, 0], [half, 0])
  } else {
    const projectionConstructor = getProjectionConstructor(projectionKey)
    if (!projectionConstructor) {
      throw new Error(`Unsupported projection "${projectionKey}" in current d3-geo stack.`)
    }
    projection = projectionConstructor()
  }

  if (projectionArg !== null) {
    applyProjectionArgument(projection, projectionKey, projectionArg)
  }

  // The map is mirrored by default (reflectX(true)) so it reads as the sky seen from the
  // ground looking up. `flipEastWest` swaps that, moving East to the other side.
  if (typeof projection.reflectX === 'function') {
    projection.reflectX(!flipEastWest)
  }

  return projection
}

function clamp (value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function getEventPosition (event: PointerEvent, element: HTMLElement): [number, number] {
  const rect = element.getBoundingClientRect()
  return [event.clientX - rect.left, event.clientY - rect.top]
}

function makeGeoZoomController (sm: Skymaps, projection: any) {
  let element: HTMLElement | null = null
  let activePointerId: number | null = null
  let mouse0: [number, number] = [0, 0]
  let zoomPoint: number[] | null = null
  let rotate = quaternionFromEuler(projection.rotate())
  let view = { r: projection.rotate(), k: projection.scale() }
  let extent: [number, number] = [0, Infinity]

  const onPointerDown = (event: PointerEvent) => {
    if (!element || event.button !== 0) {
      return
    }
    activePointerId = event.pointerId
    mouse0 = getEventPosition(event, element)
    rotate = quaternionFromEuler(projection.rotate())
    zoomPoint = position(projection, mouse0)
    // @ts-ignore
    element.setPointerCapture?.(event.pointerId)
    event.preventDefault()
  }

  const onPointerMove = (event: PointerEvent) => {
    if (!element || activePointerId === null || event.pointerId !== activePointerId) {
      return
    }
    projection.scale(view.k)
    const mouse1 = getEventPosition(event, element)
    const between = rotateBetween(zoomPoint, position(projection, mouse1))
    projection.rotate(view.r = eulerFromQuaternion(rotate = between
      ? multiply(rotate, between)
      : multiply(bank(projection, mouse0, mouse1), rotate)))
    mouse0 = mouse1
    scheduleRedraw(sm)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (activePointerId === null || event.pointerId !== activePointerId) {
      return
    }
    activePointerId = null
    scheduleRedraw(sm)
  }

  const onWheel = (event: WheelEvent) => {
    if (!element) {
      return
    }
    event.preventDefault()
    const wheelFactor = Math.pow(2, -event.deltaY * (event.deltaMode ? 0.0025 : 0.002))
    const nextScale = clamp(view.k * wheelFactor, extent[0], extent[1])
    if (nextScale === view.k) {
      return
    }
    view.k = nextScale
    projection.scale(view.k)
    scheduleRedraw(sm)
  }

  const controller: any = {}

  controller.bind = function (target: HTMLElement) {
    if (element === target) {
      return controller
    }
    controller.unbind()
    element = target
    element.style.touchAction = 'none'
    element.addEventListener('pointerdown', onPointerDown)
    element.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return controller
  }

  controller.unbind = function () {
    if (!element) {
      return controller
    }
    element.removeEventListener('pointerdown', onPointerDown)
    element.removeEventListener('wheel', onWheel)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
    window.removeEventListener('pointercancel', onPointerUp)
    activePointerId = null
    element = null
    return controller
  }

  controller.projection = function (_?: any) {
    if (!arguments.length) {
      return projection
    }
    projection = _
    view = { r: projection.rotate(), k: projection.scale() }
    return controller
  }

  controller.scaleExtent = function (_?: [number, number]) {
    if (!arguments.length || !_ ) {
      return extent.slice()
    }
    extent = [_[0], _[1]]
    view.k = clamp(view.k, extent[0], extent[1])
    projection.scale(view.k)
    return controller
  }

  controller.scale = function (_?: number) {
    if (!arguments.length || _ === undefined) {
      return view.k
    }
    view.k = clamp(_, extent[0], extent[1])
    projection.scale(view.k)
    return controller
  }

  return controller
}

function clampPan (sm: Skymaps) {
  const extent = sm.config.panExtent || 0
  const max = extent * Math.min(sm.setup.canvas.w, sm.setup.canvas.h)
  sm.setup.pan.x = clamp(sm.setup.pan.x, -max, max)
  sm.setup.pan.y = clamp(sm.setup.pan.y, -max, max)
}

// A drag controller that pans (translates) the map without rotating it. The offset is clamped
// to ±panExtent·min(w,h) so the zenith/centre never leaves the visible area — used to nudge a
// near-horizon object into view on an otherwise locked (non-interactive) map.
function makePanController (sm: Skymaps) {
  let element: HTMLElement | null = null
  let activePointerId: number | null = null
  let start: [number, number] = [0, 0]
  let startPan = { x: 0, y: 0 }

  const applyTranslate = () => {
    sm.mapGeoProjection.translate([
      sm.setup.canvas.w / 2 + sm.setup.pan.x,
      sm.setup.canvas.h / 2 + sm.setup.pan.y
    ])
  }

  const onPointerDown = (event: PointerEvent) => {
    if (!element || event.button !== 0) {
      return
    }
    activePointerId = event.pointerId
    start = getEventPosition(event, element)
    startPan = { x: sm.setup.pan.x, y: sm.setup.pan.y }
    // @ts-ignore
    element.setPointerCapture?.(event.pointerId)
    element.style.cursor = 'grabbing'
    event.preventDefault()
  }

  const onPointerMove = (event: PointerEvent) => {
    if (!element || activePointerId === null || event.pointerId !== activePointerId) {
      return
    }
    const p = getEventPosition(event, element)
    const max = (sm.config.panExtent || 0) * Math.min(sm.setup.canvas.w, sm.setup.canvas.h)
    sm.setup.pan.x = clamp(startPan.x + (p[0] - start[0]), -max, max)
    sm.setup.pan.y = clamp(startPan.y + (p[1] - start[1]), -max, max)
    applyTranslate()
    scheduleRedraw(sm)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (activePointerId === null || event.pointerId !== activePointerId) {
      return
    }
    activePointerId = null
    if (element) {
      element.style.cursor = 'grab'
    }
  }

  const controller: any = {}

  controller.bind = function (target: HTMLElement) {
    if (element === target) {
      return controller
    }
    controller.unbind()
    element = target
    element.style.touchAction = 'none'
    element.style.cursor = 'grab'
    element.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return controller
  }

  controller.unbind = function () {
    if (!element) {
      return controller
    }
    element.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
    window.removeEventListener('pointercancel', onPointerUp)
    element.style.cursor = ''
    activePointerId = null
    element = null
    return controller
  }

  return controller
}

export function updateInteraction (sm: Skymaps) {
  if (sm.config.interactive && (!sm.geoZoom || !sm.parentElement || !sm.canvas)) {
    throw new Error('You must init parentElement and geoZoom first.')
  }

  const bindingState = getInteractionBindingState(sm)
  const parent = typeof sm.parentElement === 'string'
    ? document.querySelector(sm.parentElement)
    : sm.parentElement

  if (sm.config.interactive) {
    const canvasNode = sm.canvas.node()
    if (!canvasNode) {
      throw new Error('Canvas node is missing.')
    }
    sm.geoPan?.unbind?.()
    sm.geoZoom.bind(canvasNode)

    if (bindingState.dblclickTarget && bindingState.dblclickHandler && bindingState.dblclickTarget !== parent) {
      bindingState.dblclickTarget.removeEventListener('dblclick', bindingState.dblclickHandler)
      bindingState.dblclickTarget = null
      bindingState.dblclickHandler = undefined
    }

    if (parent instanceof HTMLElement && !bindingState.dblclickHandler) {
      bindingState.dblclickHandler = (event: MouseEvent) => {
        event.preventDefault()
        sm.zoomBy(1.5625)
      }
      bindingState.dblclickTarget = parent
      parent.addEventListener('dblclick', bindingState.dblclickHandler)
    }
  } else {
    sm.geoZoom?.unbind?.()
    if (bindingState.dblclickTarget && bindingState.dblclickHandler) {
      bindingState.dblclickTarget.removeEventListener('dblclick', bindingState.dblclickHandler)
      bindingState.dblclickTarget = null
      bindingState.dblclickHandler = undefined
    }
    // A locked map can still allow a small clamped pan (drag without rotation).
    const canvasNode = sm.canvas?.node?.()
    if (sm.config.panExtent > 0 && canvasNode) {
      sm.geoPan?.bind?.(canvasNode)
    } else {
      sm.geoPan?.unbind?.()
      sm.canvas.attr('style', 'cursor: default!important')
    }
  }

  if (!bindingState.resizeHandler) {
    bindingState.resizeHandler = debounce(() => resizeAndRedraw(sm), 1000)
    window.addEventListener('resize', bindingState.resizeHandler as EventListener)
  }
}

export function unbindInteraction (sm: Skymaps) {
  const bindingState = getInteractionBindingState(sm)
  sm.geoZoom?.unbind?.()
  if (bindingState.dblclickTarget && bindingState.dblclickHandler) {
    bindingState.dblclickTarget.removeEventListener('dblclick', bindingState.dblclickHandler)
    bindingState.dblclickTarget = null
    bindingState.dblclickHandler = undefined
  }
  if (bindingState.resizeHandler) {
    window.removeEventListener('resize', bindingState.resizeHandler as EventListener)
    bindingState.resizeHandler = undefined
  }
}

export function updateProjection (sm: Skymaps) {
  sm.geoZoom?.unbind?.()
  sm.geoPan?.unbind?.()
  sm.projection = constants.PROJECTIONS[sm.config.projection]
  if (!sm.projection) {
    throw new Error(`Unsupported projection "${sm.config.projection}". Choose one from constants.PROJECTIONS.`)
  }
  sm.mapGeoProjection = makeGeoProjection(sm.config.projection, sm.projection.arg, sm.config.flipEastWest).rotate([0, 0, 0])
  sm.map = geoPath().projection(sm.mapGeoProjection).context(sm.ctx)
  sm.geoZoom = makeGeoZoomController(sm, sm.mapGeoProjection)
  sm.geoPan = makePanController(sm)
}

export function updateTransformation (sm: Skymaps) {
  let rotation: number[] = []
  if (sm.config.follow === 'center' && 'center' in sm.config) {
    rotation = getAngles(sm.config.center)
  } else if (sm.config.follow === 'zenith') {
    // Recompute the zenith for the current date/location/transform instead of reading the
    // cached `sm.zenith` (which was never refreshed). This keeps the projection centred on
    // the zenith when the projection or coordinate transform changes via updateConfig(), and
    // keeps `sm.zenith`/`config.center` consistent with setLocation()/setDate().
    const zenith = getZenith(sm.date, sm.location, sm.config.transform)
    sm.zenith = zenith
    sm.config.center = [...zenith]
    rotation = getAngles(zenith)
  }
  if (rotation) {
    sm.mapGeoProjection.rotate(rotation)
  }
}

export function resizeCanvas (sm: Skymaps) {
  const parent = document.getElementById(sm.config.container)
  if (!parent) {
    throw new Error(`A parent could not be find with ID ${sm.config.container}.`)
  }

  const { height, width } = parent!.getBoundingClientRect()
  sm.setup.container.w = width
  sm.setup.container.h = height
  sm.setup.canvas.w = width + (sm.config.background.thickness || 1.5)
  sm.setup.canvas.h = height + (sm.config.background.thickness || 1.5)

  sm.setup.canvas.top = sm.config.keepOnTop ? 0 : Math.max(0, (height - Math.max(height, width)) / 2)
  sm.setup.canvas.left = 0

  sm.setup.pixelRatio = window.devicePixelRatio || 1

  sm.canvas
    .style('top', sm.setup.canvas.top + 'px')
    .style('left', sm.setup.canvas.left + 'px')
    .style('width', sm.setup.canvas.w + 'px')
    .style('height', sm.setup.canvas.h + 'px')
    .attr('width', sm.setup.canvas.w * sm.setup.pixelRatio)
    .attr('height', sm.setup.canvas.h * sm.setup.pixelRatio)

  sm.ctx!.setTransform(sm.setup.pixelRatio, 0, 0, sm.setup.pixelRatio, 0, 0)
}

export function rescaleGeo (sm: Skymaps) {
  sm.setup.scale = (sm.projection ? sm.projection!.scale : 1) * sm.setup.container.w / 1024

  clampPan(sm)
  sm.mapGeoProjection
    .translate([sm.setup.canvas.w / 2 + sm.setup.pan.x, sm.setup.canvas.h / 2 + sm.setup.pan.y])
    .scale(sm.setup.scale * sm.setup.zoom.level)
    .clipAngle(sm.projection!.clip ? 90 : null)

  sm.geoZoom
    .scaleExtent([sm.setup.scale * 0.5, sm.setup.scale * sm.setup.zoom.extent])
    .scale(sm.setup.scale * sm.setup.zoom.level)
}

export function resizeAndRedraw (sm: Skymaps) {
  resizeCanvas(sm)
  rescaleGeo(sm)
  sm.redraw()
}

export function rotate (sm: Skymaps) {
  const originalCenter = sm.config.center || [0, 0, 0]
  const originalRotation = sm.mapGeoProjection.rotate()
  const originalScale = sm.mapGeoProjection.scale()
  const oof = sm.config.orientationfixed

  const keep = true
  const d = expRound(geoDistance(originalCenter as [number, number], sm.config.center as [number, number]), 2)
  const o = geoDistance([originalCenter[2], 0], [sm.config.center![2], 0])

  if ((d < constants.ANIMDISTANCE && o < constants.ANIMDISTANCE) || !sm.config.animate) {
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

  if (originalScale > scale * constants.ANIMSCALE) {
    zTween = interpolateNumber(originalScale, scale)
  } else {
    zTween = () => originalScale
  }

  if (o === 0) {
    oTween = () => originalRotation[2]
  } else {
    oTween = interpolateAngle(originalCenter[2], sm.config.center[2])
  }

  if (d > 3.14) {
    sm.config.center[0] -= 0.01
  }

  sm.config.orientationfixed = false

  if (d === 0) {
    cTween = () => sm.config.center
  } else {
    cTween = geoInterpolate(originalCenter as [number, number], sm.config.center as [number, number])
  }

  interval = (d !== 0) ? interval * d : interval * o

  animate(sm, interval, (t: number) => {
    const c = getAngles(cTween(t))
    c[2] = oTween(t)
    const z = t < 0.5 ? zTween(t) : zTween(1 - t)
    if (keep) {
      c[1] = originalRotation[1]
    }
    sm.geoZoom.scale(z)
    sm.mapGeoProjection.rotate(c)
    sm.redraw()
  })

  sm.config.orientationfixed = oof

  return interval
}

export function zoomToScale (sm: Skymaps, scale: number, animateZoom?: boolean) {
  const ext = sm.geoZoom.scaleExtent()
  const sc0 = sm.mapGeoProjection.scale()
  const sc1 = Math.min(Math.max(ext[0], scale), ext[1])

  if (!sm.config.animate && !animateZoom) {
    sm.geoZoom.scale(sc1)
    sm.redraw()
    return 0
  }

  const interval = constants.ANIMINTERVAL_Z * Math.sqrt(Math.abs(1 - scale / sc0))
  const zTween = interpolateNumber(sc0, sc1)
  animate(sm, interval, (t: number) => {
    sm.geoZoom.scale(zTween(t))
    sm.redraw()
  })

  return interval
}

function bank(projection: any, p0: [number, number], p1: [number, number]) {
  const t = projection.translate()
  const angle = Math.atan2(p0[1] - t[1], p0[0] - t[0]) - Math.atan2(p1[1] - t[1], p1[0] - t[0])
  return [Math.cos(angle / 2), 0, 0, Math.sin(angle / 2)]
}

function position (projection: any, point: [number, number]) {
  const spherical = projection.invert(point)
  return spherical && isFinite(spherical[0]) && isFinite(spherical[1]) ? cartesian(spherical) : null
}

function quaternionFromEuler (euler: number[]) {
  const lambda = .5 * euler[0] * radians
  const phi = .5 * euler[1] * radians
  const gamma = .5 * euler[2] * radians
  const sinLambda = Math.sin(lambda)
  const cosLambda = Math.cos(lambda)
  const sinPhi = Math.sin(phi)
  const cosPhi = Math.cos(phi)
  const sinGamma = Math.sin(gamma)
  const cosGamma = Math.cos(gamma)

  return [
    cosLambda * cosPhi * cosGamma + sinLambda * sinPhi * sinGamma,
    sinLambda * cosPhi * cosGamma - cosLambda * sinPhi * sinGamma,
    cosLambda * sinPhi * cosGamma + sinLambda * cosPhi * sinGamma,
    cosLambda * cosPhi * sinGamma - sinLambda * sinPhi * cosGamma
  ]
}

function multiply (a: number[], b: number[]) {
  const a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3]
  const b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3]

  return [
    a0 * b0 - a1 * b1 - a2 * b2 - a3 * b3,
    a0 * b1 + a1 * b0 + a2 * b3 - a3 * b2,
    a0 * b2 - a1 * b3 + a2 * b0 + a3 * b1,
    a0 * b3 + a1 * b2 - a2 * b1 + a3 * b0
  ]
}

function rotateBetween (a: number[] | null, b: number[] | null) {
  if (!a || !b) {
    return
  }
  const axis = cross(a, b)
  const norm = Math.sqrt(dot(axis, axis))
  const halfGamma = .5 * Math.acos(Math.max(-1, Math.min(1, dot(a, b))))
  const k = Math.sin(halfGamma) / norm
  return norm && [Math.cos(halfGamma), axis[2] * k, -axis[1] * k, axis[0] * k]
}

function eulerFromQuaternion (q: number[]) {
  return [
    Math.atan2(2 * (q[0] * q[1] + q[2] * q[3]), 1 - 2 * (q[1] * q[1] + q[2] * q[2])) * degrees,
    Math.asin(Math.max(-1, Math.min(1, 2 * (q[0] * q[2] - q[3] * q[1])))) * degrees,
    Math.atan2(2 * (q[0] * q[3] + q[1] * q[2]), 1 - 2 * (q[2] * q[2] + q[3] * q[3])) * degrees
  ]
}

function cartesian (spherical: number[]) {
  const lambda = spherical[0] * radians
  const phi = spherical[1] * radians
  const cosPhi = Math.cos(phi)
  return [
    cosPhi * Math.cos(lambda),
    cosPhi * Math.sin(lambda),
    Math.sin(phi)
  ]
}

function dot (a: number[], b: number[]) {
  let sum = 0
  for (let i = 0; i < a.length; ++i) {
    sum += a[i] * b[i]
  }
  return sum
}

function cross (a: number[], b: number[]) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ]
}
