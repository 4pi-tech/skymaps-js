import { SkymapThemeName } from './themes'

export interface Constellations {
  [id: string]: {
    center: number[]
    scale: number
  }
}

export interface StarsConfig {
  show: boolean
  limit: number
  colors: boolean
  style: object
  designation: boolean
  designationType: string
  designationStyle: object,
  designationLimit: number
  propername: boolean
  propernameType: string
  propernameStyle: object,
  propernameLimit: number
  size: number
  exponent: number
  scale?: number      // Clamped multiplier (~0.6-1.6) for star marker size
  labelScale?: number // Clamped multiplier (~0.6-1.6) for star label font size
  data: string // TODO: make enum
}

export interface DSOSConfig {
  show: boolean
  limit: number
  colors: boolean
  style: object
  names: boolean
  namesType: string
  nameStyle: object,
  nameLimit: number
  size: null | number
  exponent: number
  scale?: number      // Clamped multiplier (~0.6-1.6) for DSO symbol size
  labelScale?: number // Clamped multiplier (~0.6-1.6) for DSO label font size
  data: string
  symbols: {
    [key: string]: { shape: string, fill: string, stroke?: string, width?: number }
  }
}

export interface ConstellationsConfig {
  show: boolean
  names: boolean
  namesType: string // TODO: make enum
  nameStyle: object,
  lines: boolean
  lineStyle: object
  bounds: boolean
  boundStyle: object
  lineScale?: number  // Clamped multiplier (~0.6-1.6) for constellation line/boundary width
  labelScale?: number // Clamped multiplier (~0.6-1.6) for constellation name font size
}

export interface MilkyWayConfig {
  show: boolean
  style: object
}

export interface LinesConfig {
  graticule: {
    show: boolean
    stroke: string
    width: number
    opacity: number
    lon: { pos: any, fill: string, font: string }
    lat: { pos: any, fill: string, font: string }
  }
  equatorial: { show: boolean, stroke: string, width: number, opacity: number },
  ecliptic: { show: boolean, stroke: string, width: number, opacity: number },
  galactic: { show: boolean, stroke: string, width: number, opacity: number },
  supergalactic: { show: boolean, stroke: string, width: number, opacity: number },
}

export interface PlanetsConfig {
  show: boolean
  which: string[] // TODO: make enum
  // Symbols as unicode codepoints, letter abbreviations and colors to be displayed
  symbols: {
    [key: string]: { symbol: string, letter: string, fill: string, size?: number }
  },
  symbolStyle: {
    fill: string
    opacity: number
    font: string
    align: string
    baseline: string
  }
  symbolType: string
  names: boolean
  nameStyle: object,
  namesType: string // TODO: make enum
}

export interface BackgroundConfig {
  fill: string
  opacity: number
  stroke: string
  thickness: number
}

export interface HorizonConfig {
  show: boolean
  stroke: string
  width: number
  fill: string
  opacity: number
}

export interface DaylightConfig {
  show: boolean
}

export interface CardinalsConfig {
  show: boolean
  stroke: string
  fill: string
  font: string
  opacity: number
  northLabel: string
  eastLabel: string
}

export interface CustomPointsConfig {
  markerStyle: {
    fillStyle: string
    strokeStyle: string
    lineWidth: number
  }
  capsuleStyle: {
    fillStyle: string
    strokeStyle: string
    lineWidth: number
    globalAlpha: number
  }
  textStyle: {
    fillStyle: string
    font: string
    textAlign: string
    textBaseline: string
  }
  labelHeight: number
  labelPaddingX: number
  labelOffsetY: number
}

export interface CustomLinesConfig {
  style: {
    fillStyle: string
    strokeStyle: string
    lineWidth: number
  }
  capsuleStyle: {
    fillStyle: string
    strokeStyle: string
    lineWidth: number
    globalAlpha: number
  }
  textStyle: {
    fillStyle: string
    font: string
    textAlign: string
    textBaseline: string
  }
  labelHeight: number
  labelPaddingX: number
  labelShiftX: number
  labelShiftY: number
  icon: {
    show: boolean
    src: string
    size: number
    gap: number
    opacity: number
  }
}

export interface RotationUpdatedConfig {
  center: number[]
  animate?: boolean
}

export interface Config extends RotationUpdatedConfig {
  container: string
  keepOnTop: boolean,
  dataurl: string
  theme: SkymapThemeName

  projection: string // TODO: make enum
  projectionRatio: null | number
  transform: string// TODO: make enum
  center: number[]
  follow: string
  orientationfixed: boolean
  adaptable: boolean
  interactive: boolean
  flipEastWest: boolean // Mirror the map horizontally (swap East side)
  dragLimit: number // 0 = locked; >0 enables bounded drag-to-recenter (North kept up), max degrees from the zenith

  stars: StarsConfig
  dsos: DSOSConfig
  constellations: ConstellationsConfig
  mw: MilkyWayConfig
  planets: PlanetsConfig
  lines: LinesConfig
  background: BackgroundConfig
  horizon: HorizonConfig
  daylight: DaylightConfig
  cardinals: CardinalsConfig
  customPoints: CustomPointsConfig
  customLines: CustomLinesConfig
}
