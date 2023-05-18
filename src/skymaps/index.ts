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
import {
  getEquatorialShiftedDegreesFromEquatorial,
  getEquatorialShiftedDegreesFromHorizontal,
  transformCoordinates
} from './data'
import { resizeCanvas, rotate, updateInteraction, updateProjection, updateTransformation } from './update'
import { CustomLine, CustomPoint, GeographicLocation } from './types'
import { initCanvasAndContainer, makeInitialSkymap } from './factory'

// Show it all, with the given config, otherwise with default settings
const makeSkymap = function (override: object) {
  const skymap = makeInitialSkymap(override)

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
    skymap.config = {
      ...skymap.config,
      ...partialConfig,
      mw: {
        ...skymap.config.mw,
        ...partialConfig.mw
      },
      dsos: {
        ...skymap.config.dsos,
        ...partialConfig.dsos
      },
      stars: {
        ...skymap.config.stars,
        ...partialConfig.stars
      },
      planets: {
        ...skymap.config.planets,
        ...partialConfig.planets
      },
      constellations: {
        ...skymap.config.constellations,
        ...partialConfig.constellations
      },
      background: {
        ...skymap.config.background,
        ...partialConfig.background
      },
      horizon: {
        ...skymap.config.horizon,
        ...partialConfig.horizon
      },
      daylight: {
        ...skymap.config.daylight,
        ...partialConfig.daylight
      },
      lines: {
        ...skymap.config.lines,
        ...partialConfig.lines,
        graticule: {
          ...skymap.config.lines.graticule,
          ...partialConfig.lines?.graticule
        },
        equatorial: {
          ...skymap.config.lines.equatorial,
          ...partialConfig.lines?.equatorial
        },
        ecliptic: {
          ...skymap.config.lines.ecliptic,
          ...partialConfig.lines?.ecliptic
        },
        galactic: {
          ...skymap.config.lines.galactic,
          ...partialConfig.lines?.galactic
        },
        supergalactic: {
          ...skymap.config.lines.supergalactic,
          ...partialConfig.lines?.supergalactic
        }
      },
    }
    updateProjection(skymap)
    updateTransformation(skymap)
    updateInteraction(skymap)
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
    skymap.zoomTo(this.mapGeoProjection.scale() * factor)
  }

  skymap.zoomTo = function (scale: number, disableAnimation?: boolean) {
    const ext = skymap.geoZoom.scaleExtent()
    const sc0 = skymap.mapGeoProjection.scale()
    const sc1 = Math.min(Math.max(ext[0], scale), ext[1])

    if (skymap.config.disableAnimations || disableAnimation) {
      skymap.mapGeoProjection.scale(sc1)
      skymap.geoZoom.scale(sc1)
      skymap.redraw()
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
          skymap.mapGeoProjection.scale(z)
          skymap.redraw()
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

  skymap.setDate = function (date: Date, disableAnimations?: boolean) {
    skymap.date = date
    if (skymap.config.follow === 'zenith') {
      const hor = { altitude: 90, azimuth: 0 }
      const zenith = transformCoordinates(
        'Point',
        getEquatorialShiftedDegreesFromHorizontal(skymap.date, hor, skymap.location),
        skymap.config.transform
      )
      zenith[2] = 0
      rotate(skymap, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      skymap.redraw()
    }
  }

  skymap.setLocation = function (location: GeographicLocation, date?: Date, disableAnimations?: boolean) {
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

