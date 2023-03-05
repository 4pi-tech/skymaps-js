// @ts-ignore
import d3 from './libs/d3'
import './libs/d3.geo.zoom'
import './libs/d3.geo.projection'
import { Skymap } from './types'
import * as constants from './constants'
import { resizeAndRedraw } from './update'

export function initInteraction (sm: Skymap) {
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

export function initProjection (sm: Skymap) {
  sm.projection = constants.PROJECTIONS[sm.config.projection]
  sm.mapGeoProjection = makeGeoProjection(sm.config.projection, sm.projection.arg).rotate([0, 0, 0])
  sm.map = d3.geo.path().projection(sm.mapGeoProjection).context(sm.ctx)
  sm.geoZoom = d3.geo.zoom().projection(sm.mapGeoProjection).on('zoom.redraw', sm.redraw)
}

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
