import { interpolateNumber } from 'd3-interpolate'
import {
  getEquatorialShiftedDegreesFromEquatorial,
  getEquatorialShiftedDegreesFromHorizontal,
  transformCoordinates
} from './data'
import { GeographicLocation } from './types'
import { EquatorialCoordinates, HorizontalCoordinates } from 'aa-js'

export function expRound (x: number, dg: number) {
  return (Math.round(Math.pow(10, dg) * x) / Math.pow(10, dg))
}

export function getAngles (coords: number[]): number[] {
  if (coords === null || coords.length <= 0) {
    return [0, 0, 0]
  }
  const rot = [0, 0, 0] // == EULER_ANGLES.equatorial
  if (!coords[2]) {
    coords[2] = 0
  }
  return [rot[0] - coords[0], rot[1] - coords[1], rot[2] + coords[2]]
}

export function interpolateAngle (a1: number, a2: number) {
  const tau = Math.PI * 2
  const deg2rad = Math.PI / 180
  a1 = (a1 * deg2rad + tau) % tau
  a2 = (a2 * deg2rad + tau) % tau
  if (Math.abs(a1 - a2) > Math.PI) {
    if (a1 > a2) a1 = a1 - tau
    else if (a2 > a1) a2 = a2 - tau
  }
  return interpolateNumber(a1 / deg2rad, a2 / deg2rad)
}

export function getDirectionForEquatorialCoordinates (equatorialCoordinates: EquatorialCoordinates, transform: string) {
  const zenith = transformCoordinates('Point', getEquatorialShiftedDegreesFromEquatorial(equatorialCoordinates), transform)
  zenith[2] = 0
  return zenith
}

export function getDirectionForHorizontalCoordinates (horizontalCoordinates: HorizontalCoordinates, date: Date, location: GeographicLocation, transform: string) {
  const zenith = transformCoordinates('Point', getEquatorialShiftedDegreesFromHorizontal(date, horizontalCoordinates, location), transform)
  zenith[2] = 0
  return zenith
}

export function getZenith (date: Date, location: GeographicLocation, transform: string) {
  const zenith = getDirectionForHorizontalCoordinates({ altitude: 90, azimuth: 0 }, date, location, transform)
  zenith[2] = 0
  return zenith
}

export function getNadir (zenith: [number, number]) {
  const b = -zenith[1]
  let l = zenith[0] + 180
  if (l > 180) {
    l -= 360
  }
  return [l, Math.max(-90, b - 0.001)]
}

/**
 * The mean direction of a set of `[lon, lat]` directions in degrees: the
 * normalised sum of their unit vectors. Antipodal sets cancel out; the first
 * direction is returned then, so a caller always gets something to centre on.
 */
export function getSphericalCentroid (directions: number[][]): [number, number] {
  const deg2rad = Math.PI / 180
  let x = 0, y = 0, z = 0
  for (const [lon, lat] of directions) {
    const cosLat = Math.cos(lat * deg2rad)
    x += cosLat * Math.cos(lon * deg2rad)
    y += cosLat * Math.sin(lon * deg2rad)
    z += Math.sin(lat * deg2rad)
  }
  const norm = Math.sqrt(x * x + y * y + z * z)
  if (norm < 1e-9) {
    return [directions[0][0], directions[0][1]]
  }
  return [Math.atan2(y, x) / deg2rad, Math.asin(z / norm) / deg2rad]
}
