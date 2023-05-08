// @ts-ignore
import d3 from './libs/d3'
import './libs/d3.geo.zoom'
import './libs/d3.geo.projection'
import * as constants from './constants'
import { EMPTY_CUSTOM_DATA } from './constants'
import { defaultConfig } from './config'
import {
  clearCanvas,
  drawConstellations,
  drawCustomData,
  drawDSOs,
  drawGraticule,
  drawMilkyWay,
  drawOutline,
  drawPlaneLines,
  drawPlanets,
  drawStars,
  prepareDrawing
} from './drawing'
import {
  getEquatorialShiftedDegreesFromEquatorial,
  getEquatorialShiftedDegreesFromHorizontal,
  transformCoordinates
} from './data'
import { refreshSizes, resizeCanvas, rotate, updateTransformation } from './update'
import { initInteraction, initProjection } from './init'
import { CustomLine, CustomPoint, GeographicLocation } from './types'
import { makeInitialSkymap } from "./factory";

// Show it all, with the given config, otherwise with default settings
const makeSkymap = function (override: object) {
  const skymap = makeInitialSkymap(override)

  skymap.start = async function () {
    skymap.parentElement = '#' + skymap.config.container
    skymap.canvas = d3.select(skymap.parentElement).append('canvas').style('position', 'relative')
    refreshSizes(skymap)
    skymap.ctx = skymap.canvas.node().getContext('2d')
    skymap.container = d3.select(skymap.parentElement).append('container')
    initProjection(skymap)
    resizeCanvas(skymap)  // One MUST always resize after change of projection.
    initInteraction(skymap)
    await skymap.redraw()
  }

  skymap.updateProjectionAndRedraw = async function (projectionKey: string) {
    skymap.config.projection = projectionKey
    initProjection(skymap)
    resizeCanvas(skymap)
    initInteraction(skymap)
    await skymap.redraw()
  }

  skymap.updateTransformationAndRedraw = async function (transformKey: string) {
    skymap.config.transform = transformKey
    updateTransformation(skymap)
    clearCanvas(skymap)
    skymap.started = false
    await skymap.redraw()
  }

  skymap.updateSizeAndRedraw = async function () {
    clearCanvas(skymap)
    resizeCanvas(skymap)
    await skymap.redraw()
  }

  skymap.redraw = async function () {
    prepareDrawing(skymap)
    await drawMilkyWay(skymap)
    drawGraticule(skymap)
    drawPlaneLines(skymap)
    drawOutline(skymap, true)
    await drawConstellations(skymap)
    await drawStars(skymap)
    await drawDSOs(skymap)
    await drawPlanets(skymap)
    skymap.started = true
    drawCustomData(skymap)
  }

  skymap.getZoomAndExtent = function () {
    return { zoom: this.mapGeoProjection.scale(), extent: this.geoZoom.scaleExtent() }
  }

  skymap.zoomBy = async function (factor: number) {
    if (!factor || factor === 1) {
      return
    }
    await skymap.zoomTo(this.mapGeoProjection.scale() * factor)
  }

  skymap.zoomTo = async function (scale: number, disableAnimation?: boolean) {
    const ext = skymap.geoZoom.scaleExtent()
    const sc0 = skymap.mapGeoProjection.scale()
    const sc1 = Math.min(Math.max(ext[0], scale), ext[1])

    if (skymap.config.disableAnimations || disableAnimation) {
      skymap.mapGeoProjection.scale(sc1)
      skymap.geoZoom.scale(sc1)
      await skymap.redraw()
      return 0
    }

    const interval = constants.ANIMINTERVAL_Z * Math.sqrt(Math.abs(1 - scale / sc0))
    var zTween = d3.interpolateNumber(sc0, sc1)
    d3.select({})
      .transition()
      .duration(interval)
      .tween('scale', function () {
        return async function (t: number) {
          var z = zTween(t)
          skymap.mapGeoProjection.scale(z)
          await skymap.redraw()
        }
      })
    //     .transition()
    //     .duration(0)
    //     .tween('scale', async function () {
    //       skymap.geoZoom.scale(sc1)
    //       await skymap.redraw()
    //     })
    // // Keeping the block above has multiple bad effects:
    // It draws a second time at the end, which makes line more fat
    // It triggers some error in the console, as if a call to a Tweens was going beyond index
    // It prevents (maybe because of the error just above) the next animation!

    return interval
  }

  skymap.setDate = async function (date: Date, disableAnimations?: boolean) {
    skymap.date = date
    if (skymap.config.follow === 'zenith') {
      const hor = { altitude: 90, azimuth: 0 }
      const zenith = transformCoordinates(
        'Point',
        getEquatorialShiftedDegreesFromHorizontal(skymap.date, hor, skymap.location),
        skymap.config.transform
      )
      zenith[2] = 0
      await rotate(skymap, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      await skymap.redraw()
    }
  }

  skymap.setLocation = async function (location: GeographicLocation, date?: Date, disableAnimations?: boolean) {
    skymap.location = location || { latitude: 0, longitude: 0 }
    skymap.date = date || skymap.date
    if (skymap.config.follow === 'zenith') {
      const hor = { altitude: 90, azimuth: 0 }
      const zenith = transformCoordinates(
        'Point',
        getEquatorialShiftedDegreesFromHorizontal(skymap.date, hor, location),
        skymap.config.transform
      )
      zenith[2] = 0
      await rotate(skymap, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      await skymap.redraw()
    }
  }

  skymap.addCustomPointsAndRedraw = async function (points: CustomPoint[]) {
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
            skymap.dataLoader.transformerKey
          )
        }
      }
    }))

    await skymap.redraw()
  }

  skymap.clearCustomPointsAndRedraw = async function () {
    skymap.customData.points.features = []
    await skymap.redraw()
  }

  skymap.addCustomLinesAndRedraw = async function (lines: CustomLine[]) {
    skymap.customData.lines.features.push(...lines.map(l => {
      return {
        type: 'Feature',
        id: l.name,
        properties: {
          name: l.name,
          nameCoordinates: transformCoordinates(
            'Point',
            getEquatorialShiftedDegreesFromEquatorial(l.nameCoordinates),
            skymap.dataLoader.transformerKey
          ),
          style: l.options
        },
        geometry: {
          type: 'MultiLineString',
          coordinates: transformCoordinates(
            'MultiLineString',
            l.coordinatesList.map(getEquatorialShiftedDegreesFromEquatorial),
            skymap.dataLoader.transformerKey
          )
        }
      }
    }))
    await skymap.redraw()
  }

  skymap.clearCustomLinesAndRedraw = async function () {
    skymap.customData.lines.features = []
    await skymap.redraw()
  }

  skymap.clearAllCustomData = async function () {
    skymap.customData = EMPTY_CUSTOM_DATA
    await skymap.redraw()
  }

  return skymap
}

export { makeSkymap, defaultConfig }

