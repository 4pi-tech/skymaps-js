import { constants, coordinates, EquatorialCoordinates, HorizontalCoordinates, juliandays } from 'aa-js'
import { Config, GeographicLocation } from '../types'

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

export const getEquatorialShiftedDegreesFromEquatorial = function (equ: EquatorialCoordinates): number[] {
  // RA must be inside -180º to 180º!
  const shiftedRA = equ.rightAscension > 12.0 ? equ.rightAscension - 24 : equ.rightAscension
  return [shiftedRA * constants.DEG2H, equ.declination, 0]
}

export const getEquatorialShiftedDegreesFromHorizontal = function (dt: Date, hor: HorizontalCoordinates, loc: GeographicLocation): number[] {
  const jd = juliandays.getJulianDay(dt)!
  const coords = coordinates.transformHorizontalToEquatorial(jd, hor.altitude, hor.azimuth, loc.longitude, loc.latitude)
  return getEquatorialShiftedDegreesFromEquatorial(coords)
}

export function getGridValues (type: string, loc: any, config: Config) {
  if (!loc) {
    return []
  }
  if (!Array.isArray(loc)) {
    loc = [loc]
  }
  let lines: any[] = []
  //center, outline, values
  for (var i = 0; i < loc.length; i++) {
    switch (loc[i]) {
      case 'center':
        if (type === 'lat')
          lines = lines.concat(getLine(type, config.center[0], 'N', config.transform))
        else
          lines = lines.concat(getLine(type, config.center[1], 'S', config.transform))
        break
      case 'outline':
        if (type === 'lon') {
          lines = lines.concat(getLine(type, config.center[1] - 89.99, 'S', config.transform))
          lines = lines.concat(getLine(type, config.center[1] + 89.99, 'N', config.transform))
        } else {
          // TODO: hemi
          lines = lines.concat(getLine(type, config.center[0] - 179.99, 'E', config.transform))
          lines = lines.concat(getLine(type, config.center[0] + 179.99, 'W', config.transform))
        }
        break
      default:
        if (Number.isFinite(loc[i])) {
          if (type === 'lat')
            lines = lines.concat(getLine(type, loc[i], 'N', config.transform))
          else
            lines = lines.concat(getLine(type, loc[i], 'S', config.transform))
          break
        }
    }
  }
  //return [{coordinates, value, orientation}, ...]
  return jsonGridValues(lines)
}

function jsonGridValues (lines: any[]) {
  let res = []
  for (let i = 0; i < lines.length; i++) {
    let f = { type: 'Feature', 'id': i, properties: {}, geometry: { type: 'Point' } }
    // @ts-ignore
    f.properties.value = lines[i].value
    // @ts-ignore
    f.properties.orientation = lines[i].orientation
    // @ts-ignore
    f.geometry.coordinates = lines[i].coordinates
    res.push(f)
  }
  return res
}

// @ts-ignore
function getLine (type: string, loc, orient, transform: string) {
  var min, max, step, val, coord,
    tp = type,
    res = [],
    lr = loc

  if (transform === 'equatorial' && tp === 'lon') {
    tp = 'ra'
  }

  if (tp === 'ra') {
    min = 0
    max = 23
    step = 1
  } else if (tp === 'lon') {
    min = 0
    max = 350
    step = 10
  } else {
    min = -80
    max = 80
    step = 10
  }

  for (var i = min; i <= max; i += step) {
    var o = orient
    if (tp === 'lat') {
      coord = [lr, i]
      val = i.toString() + '\u00b0'
      if (i < 0) {
        o += 'S'
      } else {
        o += 'N'
      }
    } else if (tp === 'ra') {
      coord = [i * 15, lr]
      val = i.toString() + '\u02b0'
    } else {
      coord = [i, lr]
      val = i.toString() + '\u00b0'
    }

    res.push({ coordinates: coord, value: val, orientation: o })
  }
  return res
}
