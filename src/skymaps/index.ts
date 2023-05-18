// @ts-ignore
import d3 from './libs/d3'
import './libs/d3.geo.zoom'
import './libs/d3.geo.projection'
import * as constants from './constants'
import { EMPTY_CUSTOM_DATA } from './constants'
import { defaultConfig } from './config'
import {
  clearCanvas,
  drawBackground,
  drawConstellationBorders,
  drawConstellationLines,
  drawConstellationNames,
  drawCustomData,
  drawDSOs,
  drawGraticule,
  drawMilkyWay,
  drawOutline,
  drawPlaneLines,
  drawPlanets,
  drawStars,
  prepareDrawing,
  refreshDrawParams
} from './drawing'
import { getEquatorialShiftedDegreesFromEquatorial, transformCoordinates } from './data'
import { resizeCanvas, rotate, updateInteraction, updateProjection, updateTransformation, zoomToScale } from './update'
import { CustomLine, CustomPoint, GeographicLocation } from './types'
import { getMergedConfig, initCanvasAndContainer, makeInitialSkymap } from './factory'
import { getAngles, getZenith } from './utils'

// Show it all, with the given config, otherwise with default settings
const makeSkymap = function (partialConfig: object) {
  const skymap = makeInitialSkymap(partialConfig)

  skymap.start = async function () {
    initCanvasAndContainer(skymap)
    updateProjection(skymap)
    updateTransformation(skymap)
    updateInteraction(skymap)
    await prepareDrawing(skymap)
    resizeCanvas(skymap)
    skymap.redraw()
    skymap.started = true
  }

  skymap.updateConfig = async function (partialConfig: any) {
    skymap.config = getMergedConfig(skymap.config, partialConfig)
    if ('projection' in partialConfig) {
      updateProjection(skymap)
    }
    if ('transform' in partialConfig) {
      updateTransformation(skymap)
    }
    if ('projection' in partialConfig || 'transform' in partialConfig) {
      updateInteraction(skymap)
    }
    await prepareDrawing(skymap)
    resizeCanvas(skymap)
  }

  skymap.redraw = function () {
    clearCanvas(skymap)
    refreshDrawParams(skymap)

    const ext = skymap.geoZoom.scaleExtent()
    const sc0 = skymap.mapGeoProjection.scale()
    const sc1 = Math.min(Math.max(ext[0], sc0), ext[1])
    skymap.mapGeoProjection.scale(sc1)
    skymap.geoZoom.scale(sc1)

    drawBackground(skymap)
    if (skymap.config.mw.show) {
      drawMilkyWay(skymap)
    }
    if (skymap.config.lines.graticule.show) {
      drawGraticule(skymap)
    }
    drawPlaneLines(skymap)
    if (skymap.config.constellations.bounds) {
      drawConstellationBorders(skymap)
    }
    if (skymap.config.constellations.lines) {
      drawConstellationLines(skymap)
    }
    if (skymap.config.constellations.names) {
      drawConstellationNames(skymap)
    }
    if (skymap.config.stars.show) {
      drawStars(skymap)
    }
    if (skymap.config.dsos.show) {
      drawDSOs(skymap)
    }
    if (skymap.config.planets.show) {
      drawPlanets(skymap)
    }
    drawCustomData(skymap)
    drawOutline(skymap)
  }

  // skymap.getZoomAndExtent = function () {
  //   return { zoom: this.mapGeoProjection.scale(), extent: this.geoZoom.scaleExtent() }
  // }

  skymap.zoomBy = function (factor: number) {
    if (!factor || factor === 1) {
      return
    }
    zoomToScale(skymap, this.mapGeoProjection.scale() * factor)
  }

  skymap.zoomTo = function (scale: number, disableAnimation?: boolean) {
    zoomToScale(skymap, scale, disableAnimation)
  }

  skymap.setDate = function (date: Date, disableAnimations?: boolean) {
    skymap.date = date
    if (skymap.config.follow === 'zenith') {
      const zenith = getZenith(skymap.date, skymap.location, skymap.config.transform)
      rotate(skymap, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      skymap.redraw()
    }
  }

  skymap.setLocation = function (location: GeographicLocation, date?: Date, disableAnimations?: boolean) {
    skymap.location = location || { latitude: 0, longitude: 0 }
    skymap.date = date || skymap.date
    if (skymap.config.follow === 'zenith') {
      const zenith = getZenith(skymap.date, skymap.location, skymap.config.transform)
      rotate(skymap, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      skymap.redraw()
    }
  }

  skymap.addCustomPoints = function (points: CustomPoint[]) {
    skymap.customData.points.features.push(...points.map(p => {
      return {
        type: 'Feature',
        id: p.name,
        properties: {
          name: p.name,
          dim: p.size,
          style: p.options
        },
        geometry: {
          type: 'Point',
          coordinates: transformCoordinates(
            'Point',
            getEquatorialShiftedDegreesFromEquatorial(p.coordinates),
            skymap.config.transform
          )
        }
      }
    }))
  }

  skymap.clearCustomPoints = function () {
    skymap.customData.points.features = []
  }

  skymap.addCustomLines = function (lines: CustomLine[]) {
    skymap.customData.lines.features.push(...lines.map(l => {
      return {
        type: 'Feature',
        id: l.name,
        properties: {
          name: l.name,
          nameCoordinates: transformCoordinates(
            'Point',
            getEquatorialShiftedDegreesFromEquatorial(l.nameCoordinates),
            skymap.config.transform
          ),
          style: l.options
        },
        geometry: {
          type: 'MultiLineString',
          coordinates: transformCoordinates(
            'MultiLineString',
            l.coordinatesList.map(getEquatorialShiftedDegreesFromEquatorial),
            skymap.config.transform
          )
        }
      }
    }))
  }

  skymap.clearCustomLines = function () {
    skymap.customData.lines.features = []
  }

  skymap.clearAllCustomData = function () {
    skymap.customData = EMPTY_CUSTOM_DATA
  }

  return skymap
}

export { makeSkymap, defaultConfig }

