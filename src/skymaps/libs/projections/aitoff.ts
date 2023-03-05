import { acos, EPSILON, PI, sinci } from './commons'

export function aitoffRaw (lambda: number, phi: number) {
  var cosφ = Math.cos(phi), sinciα = sinci(acos(cosφ * Math.cos(lambda /= 2)))
  return [2 * cosφ * Math.sin(lambda) * sinciα, Math.sin(phi) * sinciα]
}

aitoffRaw.invert = function (x: number, y: number) {
  if (x * x + 4 * y * y > PI * PI + EPSILON) {
    return
  }
  let lambda = x
  let phi = y
  let i = 25
  do {
    var sinλ = Math.sin(lambda), sinλ_2 = Math.sin(lambda / 2), cosλ_2 = Math.cos(lambda / 2), sinφ = Math.sin(phi), cosφ = Math.cos(phi),
      sin_2φ = Math.sin(2 * phi), sin2φ = sinφ * sinφ, cos2φ = cosφ * cosφ, sin2λ_2 = sinλ_2 * sinλ_2,
      C = 1 - cos2φ * cosλ_2 * cosλ_2, E = C ? acos(cosφ * cosλ_2) * Math.sqrt(F = 1 / C) : F = 0, F,
      fx = 2 * E * cosφ * sinλ_2 - x, fy = E * sinφ - y, δxδλ = F * (cos2φ * sin2λ_2 + E * cosφ * cosλ_2 * sin2φ),
      δxδφ = F * (.5 * sinλ * sin_2φ - E * 2 * sinφ * sinλ_2),
      δyδλ = F * .25 * (sin_2φ * sinλ_2 - E * sinφ * cos2φ * sinλ), δyδφ = F * (sin2φ * cosλ_2 + E * sin2λ_2 * cosφ),
      denominator = δxδφ * δyδλ - δyδφ * δxδλ
    if (!denominator) break
    var δλ = (fy * δxδφ - fx * δyδφ) / denominator, δφ = (fx * δyδλ - fy * δxδλ) / denominator
    lambda -= δλ, phi -= δφ
  } while ((Math.abs(δλ) > EPSILON || Math.abs(δφ) > EPSILON) && --i > 0)
  return [lambda, phi]
}
