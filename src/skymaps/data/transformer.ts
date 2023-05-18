import { constants, coordinates, EquatorialCoordinates, HorizontalCoordinates, juliandays } from 'aa-js'
import { Feature, GeographicLocation, GeoJsonData } from '../types'

const deg2rad = Math.PI / 180

export const EULER_ANGLES: { [key: string]: number[] } = {
  'equatorial': [0.0, 0.0, 0.0],
  'ecliptic': [-90.0, 23.4393, 90.0].map(d => d * deg2rad),
  'inverse ecliptic': [90.0, 23.4393, -90.0].map(d => d * deg2rad),
  'galactic': [-167.1405, 62.8717, 122.9319].map(d => d * deg2rad),
  'inverse galactic': [122.9319, 62.8717, -167.1405].map(d => d * deg2rad),
  'supergalactic': [283.7542, 74.2911, 26.4504].map(d => d * deg2rad),
  'inverse supergalactic': [26.4504, 74.2911, 283.7542].map(d => d * deg2rad)
}

export const POLES_COORDS: { [key: string]: number[] } = {
  'equatorial': [0.0, 90.0],
  'ecliptic': [-90.0, 66.5607],
  'galactic': [-167.1405, 27.1283],
  'supergalactic': [-76.2458, 15.7089],
  'mars': [-42.3186, 52.8865]
}

//Transform equatorial into any coordinates, radians
export function transform (coords: number[], euler: number[]) {
  if (!euler) {
    return coords
  }

  var x, y, z
  const epsilon = 1.0e-5

  let lambda = coords[0]  // skymaps longitude 0..2pi
  if (lambda < 0) {
    lambda += Math.PI * 2
  }
  let phi = coords[1]  // skymaps latitude  -pi/2..pi/2

  lambda -= euler[0]  // skymaps longitude - skymaps coordinates of the native pole
  let beta = euler[1]  // inclination between the poles (colatitude)
  let gamma = euler[2]  // native coordinates of the skymaps pole

  x = Math.sin(phi) * Math.sin(beta) - Math.cos(phi) * Math.cos(beta) * Math.cos(lambda)
  if (Math.abs(x) < epsilon) {
    x = -Math.cos(phi + beta) + Math.cos(phi) * Math.cos(beta) * (1 - Math.cos(lambda))
  }
  y = -Math.cos(phi) * Math.sin(lambda)

  let dPsi
  if (x !== 0 || y !== 0) {
    dPsi = Math.atan2(y, x)
  } else {
    dPsi = lambda - Math.PI
  }
  let psi = (gamma + dPsi)
  if (psi > Math.PI) {
    psi -= Math.PI * 2
  }

  let theta
  if (lambda % Math.PI === 0) {
    theta = phi + Math.cos(lambda) * beta
    if (theta > Math.PI / 2) {
      theta = Math.PI - theta
    }
    if (theta < -Math.PI / 2) {
      theta = -Math.PI - theta
    }
  } else {
    z = Math.sin(phi) * Math.cos(beta) + Math.cos(phi) * Math.sin(beta) * Math.cos(lambda)
    if (Math.abs(z) > 0.99) {
      theta = Math.abs(Math.acos(Math.sqrt(x * x + y * y)))
      if (z < 0) theta *= -1
    } else {
      theta = Math.asin(z)
    }
  }

  return [psi, theta]
}

function transformDegrees (coords: number[], euler: number[]): number[] {
  return transform(coords.map(d => d * deg2rad), euler).map(d => d / deg2rad)
}

function transLine (coordsLine: number[][], euler: number[]): number[][] {
  return coordsLine.map(coords => transformDegrees(coords, euler))
}

function transMultiLine (coordsMultiLine: number[][][], euler: number[]): number[][][] {
  return coordsMultiLine.map(coordsLine => transLine(coordsLine, euler))
}

export function transformCoordinates (type: string, coordinates: number[] | number[][] | number[][][] | number[][][][], transformerKey: string) {
  if (transformerKey === 'equatorial') {
    return coordinates
  }

  let res: any = []
  const angles: number[] = EULER_ANGLES[transformerKey]

  switch (type) {
    case 'Point':
      res = transformDegrees(coordinates as number[], angles)
      break
    case 'LineString':
      res.push(transLine(coordinates as number[][], angles))
      break
    case 'MultiLineString':
      res = transMultiLine(coordinates as number[][][], angles)
      break
    case 'Polygon':
      res.push(transLine(coordinates[0] as number[][], angles))
      break
    case 'MultiPolygon':
      res.push(transMultiLine(coordinates[0] as number[][][], angles))
      break
  }

  return res
}

export function transformData (transform: string, data: GeoJsonData) {
  if (transform !== 'equatorial' && data.features) {
    const clone = JSON.parse(JSON.stringify(data))
    clone.features.forEach((feature: Feature) => {
      feature.geometry.coordinates = transformCoordinates(feature.geometry.type, feature.geometry.coordinates, transform)
    })
    return clone
  }
  return data
}

export const getEquatorialShiftedDegreesFromEquatorial = function (equ: EquatorialCoordinates): number[] {
  // RA must be inside -180º to 180º!
  const shiftedRA = equ.rightAscension > 12.0 ? equ.rightAscension - 24 : equ.rightAscension
  return [shiftedRA * constants.H2DEG, equ.declination, 0]
}

export const getEquatorialShiftedDegreesFromHorizontal = function (dt: Date, hor: HorizontalCoordinates, loc: GeographicLocation): number[] {
  const jd = juliandays.getJulianDay(dt)!
  const coords = coordinates.transformHorizontalToEquatorial(jd, hor.altitude, hor.azimuth, loc.longitude, loc.latitude)
  return getEquatorialShiftedDegreesFromEquatorial(coords)
}
