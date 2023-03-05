import { SkymapData } from './skymap'

export interface DataLoader {
  baseURL: string
  transformerKey: string
  data: SkymapData
  hasData: Function
  getData: Function
  getRemoteData: Function
}

export interface EmptyProperties {

}

export interface FeatureCustomPointProperties {
  name: string
  mag: number
  dim: number
  style: object
}

export interface FeatureCustomLineProperties {
  name: string
  nameCoordinates: number[]
  style: object
}

export interface FeatureLinesProperties {
  name: string
  orientation: string
  value: string
}

export interface FeatureStarProperties {
  name: string
  mag: number
  bv: number
  orientation: string
  value: number
  desig: string
}

export interface FeatureDSOProperties {
  desig: string
  type: string
  morph: string
  mag: number
  dim: string
  bv: string
}

export interface FeatureConstellationsProperties {
  name: string
  mag: number
  bv: number
  orientation: string
  value: number
  desig: string
  gen: string
  rank: number
  en: string
  la: string
  ar: string
  zh: string
  cz: string
  fa: string
  ee: string
  fi: string
  fr: string
  de: string
  el: string
  it: string
  ja: string
  ko: string
  hi: string
  ru: string
  es: string
  tr: string
  he: string
  sw: string
  display: number[]
}

export interface GeometryPoint {
  type: string
  coordinates: number[]
}

export interface GeometryMultiLineString {
  type: string
  coordinates: number[][][]
}

export interface GeometryMultiPolygon {
  type: string
  coordinates: number[][][][]
}

export interface Feature {
  type: string,
  id: string,
  properties: EmptyProperties | FeatureStarProperties | FeatureDSOProperties | FeatureConstellationsProperties | FeatureCustomPointProperties
  geometry: GeometryPoint | GeometryMultiLineString | GeometryMultiPolygon
}

export interface GeoJsonData {
  type: string
  features: Feature[]
}
