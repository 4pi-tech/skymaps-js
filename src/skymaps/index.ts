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
import { getEquatorialShiftedDegreesFromEquatorial, getEquatorialShiftedDegreesFromHorizontal, makeDataLoader, transformCoordinates } from './data'
import { resize, rotate, updateTransformation } from './update'
import { initInteraction, initProjection } from './init'
import { CustomLine, CustomPoint, GeographicLocation, Skymap } from './types'

// Show it all, with the given config, otherwise with default settings
const makeSkymap = function (override: object) {

  const fullConfig = { ...defaultConfig, ...override }

  const skymap: Skymap = {
    date: new Date(),
    location: { latitude: 0, longitude: 0 },
    zenith: [0, 0, 0],
    config: fullConfig,
    parentElement: null,
    projection: null,
    started: false,
    setup: {
      scale: 1,
      pixelRatio: 1,
      container: { w: 0, h: 0 },
      canvas: { w: 0, h: 0, top: 0, left: 0 },
      zoom: { extent: 0, level: 1 }
    },
    dataLoader: makeDataLoader(fullConfig.dataurl, fullConfig.transform),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    drawComponents: {},
    customData: constants.EMPTY_CUSTOM_DATA,
    start: () => null,
    updateProjectionAndRedraw: () => null,
    updateTransformationAndRedraw: () => null,
    updateSizeAndRedraw: () => null,
    redraw: () => null,
    getZoomAndExtent: () => null,
    zoomBy: () => null,
    zoomTo: () => null,
    setLocation: () => null,
    setDate: () => null,
    addCustomPointsAndRedraw: () => null,
    clearCustomPointsAndRedraw: () => null,
    addCustomLinesAndRedraw: () => null,
    clearCustomLinesAndRedraw: () => null,
    clearAllCustomData: () => null
  }

  skymap.start = async function () {
    this.parentElement = '#' + this.config.container
    this.canvas = d3.select(this.parentElement).append('canvas').style('position', 'relative')
    this.ctx = this.canvas.node().getContext('2d')
    this.container = d3.select(this.parentElement).append('container')
    initProjection(skymap)
    resize(skymap)  // One MUST always resize after change of projection.
    initInteraction(skymap)
    await skymap.redraw()
  }

  skymap.updateProjectionAndRedraw = async function (projectionKey: string) {
    skymap.config.projection = projectionKey
    initProjection(skymap)
    resize(skymap)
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
    resize(skymap)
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
    const ext = this.geoZoom.scaleExtent()
    const sc0 = this.mapGeoProjection.scale()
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

  skymap.setDate = async function (date: Date, disableAnimation?: boolean) {
    skymap.date = date
    if (skymap.config.follow === 'zenith') {
      const hor = { altitude: 90, azimuth: 0 }
      const zenith = transformCoordinates(
        'Point',
        getEquatorialShiftedDegreesFromHorizontal(skymap.date, hor, skymap.location),
        skymap.config.transform
      )
      zenith[2] = 0
      skymap.config.center = zenith
      await rotate(skymap, disableAnimation)
    } else {
      await skymap.redraw()
    }
  }

  skymap.setLocation = async function (location: GeographicLocation, date?: Date, disableAnimation?: boolean) {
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
      skymap.config.center = zenith
      await rotate(skymap, disableAnimation)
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

