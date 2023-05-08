import { Config } from './config'
import { Projection } from './projections'
import { DataLoader, GeoJsonData } from './data'
import { GeographicLocation } from './coordinates'

export interface SkymapSetup {
  scale: number
  pixelRatio: number
  container: { w: number, h: number },
  canvas: { w: number, h: number, top: number, left: number },
  zoom: { extent: number, level: number }
}

export interface SkymapData {
  [filename: string]: GeoJsonData | null

  origin: any | null // Kepler Data for the Earth.
}

export interface SkymapDrawParams {
  adapt: number
  starbase: number
  starexp: number
  dsobase: number
  dsoexp: number
}

export interface SkymapDrawComponents {
  circle?: object
  daylight?: object
  graticule?: object
}

export interface SkymapCustomData {
  points: GeoJsonData,
  lines: GeoJsonData
}

export interface Skymap {
  date: Date
  location: GeographicLocation
  config: Config
  parentElement: HTMLElement | string | null
  zenith: number[] // KEEP?
  customData: SkymapCustomData

  projection?: Projection | null
  canvas?: any
  ctx?: CanvasRenderingContext2D | null
  container?: any // d3.select(this.parentElement).append('container')
  mapGeoProjection?: any
  map?: any
  geoZoom?: any

  started: boolean
  setup: SkymapSetup
  dataLoader: DataLoader
  drawParams: SkymapDrawParams
  drawComponents: SkymapDrawComponents

  start: Function
  updateProjectionAndRedraw: Function
  updateTransformationAndRedraw: Function
  updateSizeAndRedraw: Function
  redraw: Function
  getZoomAndExtent: Function
  zoomBy: Function
  zoomTo: Function
  setLocation: Function
  setDate: Function
  addCustomPointsAndRedraw: Function
  clearCustomPointsAndRedraw: Function
  addCustomLinesAndRedraw: Function
  clearCustomLinesAndRedraw: Function
  clearAllCustomData: Function
}
