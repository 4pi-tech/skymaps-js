// @ts-ignore
import d3 from './libs/d3'
import { refreshSizes } from './update'
import { defaultConfig } from "./config";
import { Skymap } from "./types";
import { makeDataLoader } from "./data";
import * as constants from "./constants";

export const makeInitialSkymap = function (override: object): Skymap {

  const fullConfig = { ...defaultConfig, ...override }

  return {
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
    updateConfig: () => null,
    updateSizes: () => null,
    redraw: () => null,
    zoomBy: () => null,
    zoomTo: () => null,
    setLocation: () => null,
    setDate: () => null,
    addCustomPoints: () => null,
    clearCustomPoints: () => null,
    addCustomLines: () => null,
    clearCustomLines: () => null,
    clearAllCustomData: () => null
  }
}

export function initCanvasAndContainer (sm: Skymap) {
  sm.parentElement = '#' + sm.config.container
  sm.canvas = d3.select(sm.parentElement).append('canvas').style('position', 'relative')
  refreshSizes(sm)
  sm.ctx = sm.canvas.node().getContext('2d')
  sm.container = d3.select(sm.parentElement).append('container')
}

