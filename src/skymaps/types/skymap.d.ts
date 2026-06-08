import { Config } from './config'
import { Projection } from './projections'
import { DataLoader, Feature, GeoJsonData } from './data'
import { GeographicLocation } from './coordinates'

export interface SkymapsSetup {
  scale: number
  pixelRatio: number
  container: { w: number, h: number },
  canvas: { w: number, h: number, top: number, left: number },
  zoom: { extent: number, level: number }
  pan: { x: number, y: number } // Screen-space pan offset (clamped), see config.panExtent
}

export interface SkymapsData {
  [filename: string]: GeoJsonData | null

  origin: any | null // Kepler Data for the Earth.
}

export interface SkymapsDrawParams {
  adapt: number
  starbase: number
  starexp: number
  dsobase: number
  dsoexp: number
}

export interface SkymapsDrawComponents {
  horizon?: object
  daylight?: object
  graticule?: object
  stars?: Feature[]
  dsos?: Feature[]
  mwFeatures?: Feature[]
  mwFeaturesReversed?: Feature[]
  mwProbe?: { canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D | null }
}

export interface SkymapsCustomData {
  points: GeoJsonData,
  lines: GeoJsonData
}

export interface Skymaps {
  date: Date
  location: GeographicLocation
  config: Config
  parentElement: HTMLElement | string | null
  zenith: number[] // KEEP?
  customData: SkymapsCustomData

  projection?: Projection | null
  canvas?: any
  ctx?: CanvasRenderingContext2D | null
  container?: any // d3.select(this.parentElement).append('container')
  mapGeoProjection?: any
  map?: any
  geoZoom?: any
  geoPan?: any

  ready: boolean
  setup: SkymapsSetup
  dataLoader: DataLoader
  drawParams: SkymapsDrawParams
  drawComponents: SkymapsDrawComponents
  redrawFrameId?: number | null
  tweenFrameId?: number | null

  start: Function
  stop: Function
  updateConfig: Function
  setTheme: Function
  updateSizes: Function
  redraw: Function
  zoomBy: Function
  zoomTo: Function
  centerCoordinates: Function
  setLocation: Function
  setDate: Function
  addCustomPoints: Function
  clearCustomPoints: Function
  addCustomLines: Function
  clearCustomLines: Function
  clearAllCustomData: Function
}
