import { describe, expect, it } from 'vitest'
import { getSphericalCentroid } from './utils'
import { getContrastTextColor } from './drawing/helpers'

describe('getSphericalCentroid', () => {
  it('is the direction itself for a single direction', () => {
    const [lon, lat] = getSphericalCentroid([[120, -30]])
    expect(lon).toBeCloseTo(120, 6)
    expect(lat).toBeCloseTo(-30, 6)
  })

  it('sits between two directions, across the 180º seam too', () => {
    const [lon, lat] = getSphericalCentroid([[170, 0], [-170, 0]])
    expect(Math.abs(lon)).toBeCloseTo(180, 6)
    expect(lat).toBeCloseTo(0, 6)
  })

  it('falls back to the first direction when they cancel out', () => {
    expect(getSphericalCentroid([[0, 0], [180, 0]])).toEqual([0, 0])
  })
})

describe('getContrastTextColor', () => {
  it('puts dark text on light colours and light text on dark ones', () => {
    expect(getContrastTextColor('#ffd43b')).toBe('#111111')
    expect(getContrastTextColor('#1c2024')).toBe('#ffffff')
    expect(getContrastTextColor('fff')).toBe('#111111')
  })

  it('defaults to light text for anything it cannot parse', () => {
    expect(getContrastTextColor('rgb(1,2,3)')).toBe('#ffffff')
    expect(getContrastTextColor(undefined)).toBe('#ffffff')
  })
})
