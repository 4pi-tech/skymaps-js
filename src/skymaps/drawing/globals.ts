import { Skymaps } from '../types'

export function refreshDrawParams (sm: Skymaps) {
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

export function clearCanvas (sm: Skymaps) {
  sm.ctx?.clearRect(0, 0, sm.setup.canvas.w, sm.setup.canvas.h)
}
