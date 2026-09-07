import './skymaps.css'
import { EMPTY_CUSTOM_DATA } from './constants'
import type { CustomLine, CustomPoint, EquatorialCoordinates, GeographicLocation, SkymapThemeName } from './types'
import { getMergedConfig, initCanvasAndContainer, makeInitialSkymaps } from './factory'
import { getEquatorialShiftedDegreesFromEquatorial, transformCoordinates } from './data'
import { getDirectionForEquatorialCoordinates, getSphericalCentroid, getZenith } from './utils'
import {
  clearCanvas,
  drawBackground,
  drawCardinals,
  drawConstellationBorders,
  drawConstellationLines,
  drawConstellationNames,
  drawCustomLines,
  drawCustomPoints,
  drawDaylight,
  drawDSOs,
  drawGraticule,
  drawHorizon,
  drawMilkyWay,
  drawOutline,
  drawPlaneLines,
  drawPlanets,
  drawStars,
  prepareBackgroundDrawing,
  prepareDrawing,
  prepareGraticuleDrawing,
  prepareOutlineDrawing,
  refreshDrawParams
} from './drawing'
import {
  getFitScale,
  rescaleGeo,
  resizeCanvas,
  rotate,
  unbindInteraction,
  updateInteraction,
  updateProjection,
  updateTransformation,
  zoomToScale
} from './update'

export const useSkymaps = function (initialConfig: any = {}) {
  const skymaps = makeInitialSkymaps(initialConfig)
  
  skymaps.updateConfig = async function (partialConfig: any = {}) {
    skymaps.config = getMergedConfig(skymaps.config, partialConfig)
    // A standalone east-west flip just toggles reflectX on the live projection (no need to
    // rebuild it). When the projection itself changes, updateProjection() applies the flip.
    if ('flipEastWest' in partialConfig && !('projection' in partialConfig) &&
      skymaps.mapGeoProjection && typeof skymaps.mapGeoProjection.reflectX === 'function') {
      skymaps.mapGeoProjection.reflectX(!skymaps.config.flipEastWest)
    }
    if ('projection' in partialConfig) {
      updateProjection(skymaps)
    }
    if ('transform' in partialConfig) {
      updateTransformation(skymaps)
    }
    if ('projection' in partialConfig || 'transform' in partialConfig) {
      rescaleGeo(skymaps)
      updateInteraction(skymaps)
      await prepareDrawing(skymaps)
      resizeCanvas(skymaps)
    } else {
      // Re-bind interaction when the drag/rotation mode changes (engine already started).
      if (('dragLimit' in partialConfig || 'interactive' in partialConfig) && skymaps.geoZoom) {
        updateInteraction(skymaps)
      }
      await prepareDrawing(skymaps)
    }
  }

  skymaps.setTheme = async function (theme: SkymapThemeName) {
    await skymaps.updateConfig({ theme })
    skymaps.redraw()
  }
  
  skymaps.updateSizes = function () {
    resizeCanvas(skymaps)
    rescaleGeo(skymaps)
  }
  
  skymaps.redraw = function () {
    clearCanvas(skymaps)
    refreshDrawParams(skymaps)
    
    drawBackground(skymaps)
    if (skymaps.config.mw.show) {
      drawMilkyWay(skymaps)
    }
    if (skymaps.config.lines.graticule.show) {
      drawGraticule(skymaps)
    }
    drawPlaneLines(skymaps)
    if (skymaps.config.constellations.bounds) {
      drawConstellationBorders(skymaps)
    }
    if (skymaps.config.constellations.lines) {
      drawConstellationLines(skymaps)
    }
    if (skymaps.config.constellations.names) {
      drawConstellationNames(skymaps)
    }
    if (skymaps.config.stars.show) {
      drawStars(skymaps)
    }
    if (skymaps.config.dsos.show) {
      drawDSOs(skymaps)
    }
    if (skymaps.config.planets.show) {
      drawPlanets(skymaps)
    }
    if (skymaps.config.horizon.show) {
      drawHorizon(skymaps)
    }
    drawCustomPoints(skymaps)
    drawCustomLines(skymaps)
    if (skymaps.config.daylight.show) {
      drawDaylight(skymaps)
    }
    drawOutline(skymaps)
    if (skymaps.config.cardinals.show) {
      drawCardinals(skymaps)
    }
  }
  
  skymaps.zoomBy = function (factor: number) {
    if (!factor || factor === 1) {
      return
    }
    zoomToScale(skymaps, skymaps.mapGeoProjection.scale() * factor)
  }
  
  skymaps.zoomTo = function (scale: number, animate: boolean = false) {
    zoomToScale(skymaps, scale, animate)
  }
  
  skymaps.setDate = function (date: Date, animate: boolean = false) {
    skymaps.date = date
    if (skymaps.config.follow === 'zenith') {
      skymaps.config.center = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
      rotate(skymaps)
    } else {
      skymaps.redraw()
    }
  }
  
  skymaps.setLocation = function (location: GeographicLocation, date?: Date, animate: boolean = false) {
    skymaps.location = location || { latitude: 0, longitude: 0 }
    skymaps.date = date || skymaps.date
    if (skymaps.config.follow === 'zenith') {
      skymaps.config.center = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
      rotate(skymaps)
    } else {
      skymaps.redraw()
    }
  }
  
  skymaps.centerCoordinates = function (equCoords: EquatorialCoordinates, animate: boolean = false) {
    skymaps.config.center = getDirectionForEquatorialCoordinates(equCoords, skymaps.config.transform)
    rotate(skymaps)
  }

  /**
   * Re-orient and zoom so that every one of `coordsList` is on the map:
   * centre on their mean direction, then pick the largest scale at which
   * the farthest still fits inside the canvas (with some padding), bounded
   * by `maxZoomLevel` times the fit-to-container scale so a lone target
   * does not become a blank close-up. The map stops following the zenith
   * (`follow` becomes `'center'`) so later date changes keep the framing;
   * `followZenith()` hands it back. Returns the zoom level applied, or
   * null when there was nothing to fit.
   */
  skymaps.fitCoordinates = function (coordsList: EquatorialCoordinates[], options: { paddingFraction?: number, maxZoomLevel?: number, keepOrientation?: boolean } = {}) {
    if (!coordsList || coordsList.length === 0 || !skymaps.mapGeoProjection) {
      return null
    }
    const paddingFraction = options.paddingFraction ?? 0.15
    const maxZoomLevel = options.maxZoomLevel ?? 4
    const roll = options.keepOrientation === false ? 0 : (skymaps.config.center?.[2] ?? 0)

    const directions = coordsList.map(coords => getDirectionForEquatorialCoordinates(coords, skymaps.config.transform))
    const [lon, lat] = getSphericalCentroid(directions)
    const center = [lon, lat, roll]

    const fitScale = getFitScale(skymaps, center, directions, paddingFraction)
    skymaps.config.follow = 'center'
    skymaps.config.center = center
    rotate(skymaps)
    if (fitScale !== null && skymaps.setup.scale) {
      zoomToScale(skymaps, Math.min(fitScale, skymaps.setup.scale * maxZoomLevel))
    }
    return skymaps.setup.zoom.level
  }

  /** Back to following the zenith for the current date and location, at the fit-to-container zoom. */
  skymaps.followZenith = function () {
    skymaps.config.follow = 'zenith'
    skymaps.config.center = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
    rotate(skymaps)
    if (skymaps.setup.scale) {
      zoomToScale(skymaps, skymaps.setup.scale)
    }
  }
  
  skymaps.addCustomPoints = function (points: CustomPoint[]) {
    skymaps.customData.points.features.push(...points.map(p => {
      return {
        type: 'Feature',
        id: p.name,
        properties: {
          name: p.name,
          // Kept, as addCustomLines keeps them: drawCustomPoints reads the
          // colour and the marker radius from here.
          style: p.options,
          dim: p.size
        },
        geometry: {
          type: 'Point',
          coordinates: transformCoordinates(
            'Point',
            getEquatorialShiftedDegreesFromEquatorial(p.coordinates),
            skymaps.config.transform
          )
        }
      }
    }))
  }
  
  skymaps.clearCustomPoints = function () {
    skymaps.customData.points.features = []
  }
  
  skymaps.addCustomLines = function (lines: CustomLine[]) {
    skymaps.customData.lines.features.push(...lines.map(l => {
      return {
        type: 'Feature',
        id: l.name,
        properties: {
          labels: l.labels.map(label => {
            return {
              ...label,
              coordinates: transformCoordinates(
                'Point',
                getEquatorialShiftedDegreesFromEquatorial(label.coordinates),
                skymaps.config.transform
              )
            }
          }),
          style: l.options
        },
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            transformCoordinates(
              'MultiLineString',
              l.coordinatesList.map(getEquatorialShiftedDegreesFromEquatorial),
              skymaps.config.transform
            )
          ]
        }
      }
    }))
  }
  
  skymaps.clearCustomLines = function () {
    skymaps.customData.lines.features = []
  }
  
  skymaps.clearAllCustomData = function () {
    skymaps.customData = EMPTY_CUSTOM_DATA
  }
  
  skymaps.stop = function () {
    if (skymaps.redrawFrameId != null) {
      window.cancelAnimationFrame(skymaps.redrawFrameId)
      skymaps.redrawFrameId = null
    }
    if (skymaps.tweenFrameId != null) {
      window.cancelAnimationFrame(skymaps.tweenFrameId)
      skymaps.tweenFrameId = null
    }
    unbindInteraction(skymaps)
  }

  skymaps.start = async function () {
    initCanvasAndContainer(skymaps)
    updateProjection(skymaps)
    updateTransformation(skymaps)
    updateInteraction(skymaps)
    resizeCanvas(skymaps)
    rescaleGeo(skymaps)
    // Start immediately to draw non-data stuff for better UX
    prepareBackgroundDrawing(skymaps)
    prepareOutlineDrawing(skymaps)
    drawBackground(skymaps)
    drawOutline(skymaps)
    if (skymaps.config.lines.graticule.show) {
      prepareGraticuleDrawing(skymaps)
      drawGraticule(skymaps)
    }
    // Now fetch data and prepare drawing everything
    await prepareDrawing(skymaps)
    skymaps.geoZoom.scale(skymaps.mapGeoProjection.scale())
    skymaps.mapGeoProjection.scale(skymaps.mapGeoProjection.scale())
    skymaps.redraw()
    skymaps.ready = true
  }
  
  return skymaps
}

export { defaultSkymapTheme, getSkymapThemeConfig, isSkymapThemeName, skymapThemes } from './themes'
export type { SkymapThemeDefinition, SkymapThemeName } from './types'
