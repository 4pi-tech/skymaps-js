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
  export function geoContains (object: any, point: [number, number]): boolean
  export function geoArea (object: any): number
  export function geoPath (): GeoPath
  export function geoGraticule (): GeoGraticule
  export function geoCircle (): GeoCircle
}

declare module 'd3-selection' {
  export function select (selector: any): any
}
