import { EPSILON2, halfPI, PI, sgn } from './commons'

const bakerφ = Math.log(1 + Math.SQRT2)

export function bakerRaw (lambda: number, phi: number) {
  var φ0 = Math.abs(phi)
  return φ0 < PI / 4 ? [lambda, Math.log(Math.tan(PI / 4 + phi / 2))] : [lambda * Math.cos(φ0) * (2 * Math.SQRT2 - 1 / Math.sin(φ0)), sgn(phi) * (2 * Math.SQRT2 * (φ0 - PI / 4) - Math.log(Math.tan(φ0 / 2)))]
}

bakerRaw.invert = function (x: number, y: number) {
  if ((y0 = Math.abs(y)) < bakerφ) return [x, 2 * Math.atan(Math.exp(y)) - halfPI]
  var sqrt8 = Math.sqrt(8), φ = PI / 4, i = 25, δ, y0
  do {
    var cosφ_2 = Math.cos(φ / 2), tanφ_2 = Math.tan(φ / 2)
    φ -= δ = (sqrt8 * (φ - PI / 4) - Math.log(tanφ_2) - y0) / (sqrt8 - .5 * cosφ_2 * cosφ_2 / tanφ_2)
  } while (Math.abs(δ) > EPSILON2 && --i > 0)
  return [x / (Math.cos(φ) * (sqrt8 - 1 / Math.sin(φ))), sgn(y) * φ]
}
