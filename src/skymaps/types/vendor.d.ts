declare module 'lodash/debounce' {
  const debounce: any
  export default debounce
}

declare module 'aa-js' {
  export type Degree = number
  export type Radian = number

  export interface EquatorialCoordinates {
    ra: Degree | Radian
    dec: Degree | Radian
    [key: string]: any
  }

  export interface HorizontalCoordinates {
    az?: Degree | Radian
    alt?: Degree | Radian
    azimuth?: Degree | Radian
    altitude?: Degree | Radian
    [key: string]: any
  }

  export const DEG2RAD: number
  export const coordinates: Record<string, (...args: any[]) => any>
  export const juliandays: Record<string, (...args: any[]) => any>
}

declare module 'd3-interpolate' {
  export function interpolateNumber (a: number, b: number): (t: number) => number
  export function interpolateLab (a: string, b: string): (t: number) => string
}

declare module 'd3-scale' {
  export interface ScaleQuantize<Range> {
    (value: number): Range
    domain(domain: [number, number]): ScaleQuantize<Range>
    range(range: Range[]): ScaleQuantize<Range>
  }

  export function scaleQuantize<Range = number> (): ScaleQuantize<Range>
}

declare module 'd3-geo' {
  export function geoDistance (a: [number, number], b: [number, number]): number
  export function geoInterpolate (a: [number, number], b: [number, number]): (t: number) => [number, number]
  export interface GeoPath {
    (object: any): any
    projection(projection: any): GeoPath
    context(context: any): GeoPath
  }
  export interface GeoGraticule {
    (): any
    outline(): any
    stepMinor(step: [number, number]): GeoGraticule
  }
  export interface GeoCircle {
    (): any
    center(center: [number, number]): GeoCircle
    radius(radius: number): GeoCircle
  }
  export function geoPath (): GeoPath
  export function geoGraticule (): GeoGraticule
  export function geoCircle (): GeoCircle
}

declare module 'd3-selection' {
  export function select (selector: any): any
}
