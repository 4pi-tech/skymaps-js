import { Skymaps } from '../types'
import { scaleReference } from '../update'

export function refreshDrawParams (sm: Skymaps) {
  const currentRotation = sm.mapGeoProjection.rotate()
  sm.config.center = [-currentRotation[0], -currentRotation[1], currentRotation[2]]

  // Keep the star-size adapt factor consistent with rescaleGeo: scale off the
  // smaller container dimension, not the width alone.
  const zoomLevel = sm.setup.zoom.level
  const scale = sm.projection!.scale * scaleReference(sm) / 1024 * zoomLevel

  sm.drawParams = {
    adapt: sm.config.adaptable ? Math.sqrt(sm.mapGeoProjection.scale() / scale) : 1,
    starbase: sm.config.stars.size,
    starexp: sm.config.stars.exponent,
    dsobase: sm.config.dsos.size || sm.config.stars.size,
    dsoexp: sm.config.dsos.exponent || sm.config.stars.exponent
  }
}

export function clearCanvas (sm: Skymaps) {
  sm.ctx?.clearRect(0, 0, sm.setup.canvas.w, sm.setup.canvas.h)
}
