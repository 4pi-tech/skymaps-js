import Decimal from 'decimal.js'
import type { EquatorialCoordinates, HorizontalCoordinates } from 'aa-js/dist/types'
import { constants, coordinates, juliandays } from 'aa-js'
import { Feature, GeographicLocation, GeoJsonData } from '../types'

const deg2rad = Decimal.acos(-1).dividedBy(180)

export const EULER_ANGLES: { [key: string]: Decimal[] } = {
  'equatorial': ['0.0', '0.0', '0.0'].map(v => new Decimal(v)),
  'ecliptic': ['-90.0', '23.4393', '90.0'].map(d => new Decimal(d).mul(deg2rad)),
  'inverse ecliptic': ['90.0', '23.4393', '-90.0'].map(d => new Decimal(d).mul(deg2rad)),
  'galactic': ['-167.1405', '62.8717', '122.9319'].map(d => new Decimal(d).mul(deg2rad)),
  'inverse galactic': ['122.9319', '62.8717', '-167.1405'].map(d => new Decimal(d).mul(deg2rad)),
  'supergalactic': ['283.7542', '74.2911', '26.4504'].map(d => new Decimal(d).mul(deg2rad)),
  'inverse supergalactic': ['26.4504', '74.2911', '283.7542'].map(d => new Decimal(d).mul(deg2rad))
}

export const POLES_COORDS: { [key: string]: Decimal[] } = {
  'equatorial': ['0.0', '90.0'].map(v => new Decimal(v)),
  'ecliptic': ['-90.0', '66.5607'].map(v => new Decimal(v)),
  'galactic': ['-167.1405', '27.1283'].map(v => new Decimal(v)),
  'supergalactic': ['-76.2458', '15.7089'].map(v => new Decimal(v)),
  'mars': ['-42.3186', '52.8865'].map(v => new Decimal(v))
}

//Transform equatorial into any coordinates, radians
export function transform (coords: (Decimal | number)[], euler: (Decimal | number)[]): Decimal[] {
  if (!euler) {
    return coords.map(v => new Decimal(v))
  }

  var x, y, z
  const epsilon = new Decimal(1.0e-5)

  let lambda = new Decimal(coords[0])  // skymaps longitude 0..2pi
  if (lambda.lessThan(0)) {
    lambda = lambda.plus(constants.PI.mul(2))
  }
  let phi = new Decimal(coords[1])  // skymaps latitude  -pi/2..pi/2

  lambda = lambda.minus(euler[0])  // skymaps longitude - skymaps coordinates of the native pole
  let beta = new Decimal(euler[1])  // inclination between the poles (colatitude)
  let gamma = new Decimal(euler[2])  // native coordinates of the skymaps pole

  x = Decimal.sin(phi).mul(Decimal.sin(beta)).minus(Decimal.cos(phi).mul(Decimal.cos(beta)).mul(Decimal.cos(lambda)))
  if (Decimal.abs(x).lessThan(epsilon)) {
    x = x.plus(
      constants.MINUSONE.mul(Decimal.cos(phi.plus(beta)))
        .plus(Decimal.cos(phi).mul(Decimal.cos(beta)).mul(constants.ONE.minus(Decimal.cos(lambda))))
    )
  }
  y = constants.MINUSONE.mul(Decimal.cos(phi)).mul(Decimal.sin(lambda))

  let dPsi
  if (x.toNumber() !== 0 || y.toNumber() !== 0) {
    dPsi = Decimal.atan2(y, x)
  } else {
    dPsi = lambda.minus(constants.PI)
  }
  let psi = gamma.plus(dPsi)
  if (psi.greaterThan(constants.PI)) {
    psi = psi.minus(constants.PI.mul(2))
  }

  let theta
  if (lambda.mod(constants.PI).toNumber() === 0) {
    theta = phi.plus(Decimal.cos(lambda).mul(beta))
    if (theta.greaterThan(constants.PI.dividedBy(2))) {
      theta = constants.PI.minus(theta)
    }
    if (theta.lessThan(constants.MINUSONE.mul(constants.PI.dividedBy(2)))) {
      theta = constants.MINUSONE.mul(constants.PI).minus(theta)
    }
  } else {
    z = Decimal.sin(phi).mul(Decimal.cos(beta)).plus(Decimal.cos(phi).mul(Decimal.sin(beta)).mul(Decimal.cos(lambda)))
    if (Decimal.abs(z).greaterThan(0.99)) {
      theta = Decimal.abs(Decimal.acos(Decimal.sqrt(x.pow(2).plus(y.plus(2)))))
      if (z.lessThan(0)) {
        theta = theta.mul(constants.MINUSONE)
      }
    } else {
      theta = Decimal.asin(z)
    }
  }

  return [psi, theta]
}

function transformDegrees (coords: (Decimal | number)[], euler: (Decimal | number)[]): Decimal[] {
  return transform(coords.map(d => new Decimal(d).mul(deg2rad)), euler).map(d => new Decimal(d).dividedBy(deg2rad))
}

function transLine (coordsLine: (Decimal | number)[][], euler: (Decimal | number)[]): Decimal[][] {
  return coordsLine.map(coords => transformDegrees(coords, euler))
}

function transMultiLine (coordsMultiLine: (Decimal | number)[][][], euler: (Decimal | number)[]): Decimal[][][] {
  return coordsMultiLine.map(coordsLine => transLine(coordsLine, euler))
}

export function transformCoordinates (type: string, coordinates: (Decimal | number)[] | (Decimal | number)[][] | (Decimal | number)[][][] | (Decimal | number)[][][][], transformerKey: string) {
  if (transformerKey === 'equatorial') {
    return coordinates
  }

  let res: any = []
  const angles: Decimal[] = EULER_ANGLES[transformerKey]

  switch (type) {
    case 'Point':
      res = transformDegrees(coordinates as Decimal[], angles)
      break
    case 'LineString':
      res.push(transLine(coordinates as Decimal[][], angles))
      break
    case 'MultiLineString':
      res = transMultiLine(coordinates as Decimal[][][], angles)
      break
    case 'Polygon':
      res.push(transLine(coordinates[0] as Decimal[][], angles))
      break
    case 'MultiPolygon':
      res.push(transMultiLine(coordinates[0] as Decimal[][][], angles))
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

export const getEquatorialShiftedDegreesFromEquatorial = function (equ: EquatorialCoordinates): Decimal[] {
  // RA must be inside -180º to 180º!
  const shiftedRA = equ.rightAscension.greaterThan(12) ? equ.rightAscension.minus(24) : equ.rightAscension
  return [shiftedRA.mul(constants.H2DEG), equ.declination, constants.ZERO]
}

export const getEquatorialShiftedDegreesFromHorizontal = function (dt: Date, hor: HorizontalCoordinates, loc: GeographicLocation): Decimal[] {
  const jd = juliandays.getJulianDay(dt)!
  const coords = coordinates.transformHorizontalToEquatorial(jd, hor.altitude, hor.azimuth, loc.longitude, loc.latitude)
  return getEquatorialShiftedDegreesFromEquatorial(coords)
}
