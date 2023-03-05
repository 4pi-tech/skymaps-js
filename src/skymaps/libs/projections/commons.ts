export const EPSILON = 1e-6
export const EPSILON2 = EPSILON * EPSILON
export const PI: number = Math.PI
export const halfPI: number = PI / 2
export const sqrtPI: number = Math.sqrt(PI)
export const radians: number = PI / 180
export const degrees: number = 180 / PI

export function sinci (x: number) {
  return x ? x / Math.sin(x) : 1
}

export function sgn (x: number) {
  return x > 0 ? 1 : x < 0 ? -1 : 0
}

export function asin (x: number) {
  return x > 1 ? halfPI : x < -1 ? -halfPI : Math.asin(x)
}

export function acos (x: number) {
  return x > 1 ? 0 : x < -1 ? PI : Math.acos(x)
}

export function asqrt (x: number) {
  return x > 0 ? Math.sqrt(x) : 0
}

export function tanh (x: number) {
  x = Math.exp(2 * x)
  return (x - 1) / (x + 1)
}

export function sinh (x: number) {
  return .5 * (Math.exp(x) - Math.exp(-x))
}

export function cosh (x: number) {
  return .5 * (Math.exp(x) + Math.exp(-x))
}

export function arsinh (x: number) {
  return Math.log(x + asqrt(x * x + 1))
}

export function arcosh (x: number) {
  return Math.log(x + asqrt(x * x - 1))
}
