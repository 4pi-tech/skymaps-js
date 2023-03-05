// @ts-ignore
import d3 from '../d3'
import { asin, EPSILON } from './commons'

export function airyRaw (beta: number) {
  const tanBeta_2 = Math.tan(.5 * beta), B = 2 * Math.log(Math.cos(.5 * beta)) / (tanBeta_2 * tanBeta_2)

  function forward (lambda: number, phi: number) {
    var cosλ = Math.cos(lambda), cosφ = Math.cos(phi), sinφ = Math.sin(phi), cosz = cosφ * cosλ,
      K = -((1 - cosz ? Math.log(.5 * (1 + cosz)) / (1 - cosz) : -.5) + B / (1 + cosz))
    return [K * cosφ * Math.sin(lambda), K * sinφ]
  }

  forward.invert = function (x: number, y: number) {
    var ρ = Math.sqrt(x * x + y * y), z = beta * -.5, i = 50, δ
    if (!ρ) return [0, 0]
    do {
      var z_2 = .5 * z, cosz_2 = Math.cos(z_2), sinz_2 = Math.sin(z_2), tanz_2 = Math.tan(z_2),
        lnsecz_2 = Math.log(1 / cosz_2)
      z -= δ = (2 / tanz_2 * lnsecz_2 - B * tanz_2 - ρ) / (-lnsecz_2 / (sinz_2 * sinz_2) + 1 - B / (2 * cosz_2 * cosz_2))
    } while (Math.abs(δ) > EPSILON && --i > 0)
    var sinz = Math.sin(z)
    return [Math.atan2(x * sinz, ρ * Math.cos(z)), asin(y * sinz / ρ)]
  }

  return forward
}

export function airyProjection () {
  var β = Math.PI / 2, m = d3.geo.projectionMutator(airyRaw), p = m(β)
  p.radius = function (_: any) {
    if (!arguments.length) return β / Math.PI * 180
    return m(β = _ * Math.PI / 180)
  }
  return p
}
