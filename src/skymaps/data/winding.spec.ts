import { describe, expect, it } from 'vitest'
import { geoArea, geoCircle, geoContains } from 'd3-geo'
import { normalizePolygonWinding } from './winding'

const SPHERE = 4 * Math.PI

function circle (center: [number, number], radius: number): number[][] {
  return geoCircle().center(center).radius(radius)().coordinates[0]
}

function reversed (ring: number[][]): number[][] {
  return ring.slice().reverse()
}

function feature (rings: number[][][]) {
  return {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Polygon', coordinates: rings } }]
  } as any
}

// The area d3-geo reads off the winding, as a fraction of the sphere. It only matches the region
// geoContains() reports when every ring keeps that region on the same side.
function windingArea (data: any): number {
  return geoArea(data.features[0]) / SPHERE
}

function contains (data: any, point: [number, number]): boolean {
  return geoContains(data.features[0], point)
}

describe('normalizePolygonWinding', () => {
  it('leaves a well-wound disc alone', () => {
    const disc = feature([circle([0, 0], 20)])
    expect(windingArea(disc)).toBeCloseTo(0.0302, 3)
    expect(windingArea(normalizePolygonWinding(disc))).toBeCloseTo(0.0302, 3)
  })

  it('turns an inside-out disc the right way round', () => {
    const inverted = feature([reversed(circle([0, 0], 20))])
    expect(windingArea(inverted)).toBeCloseTo(0.9698, 3)
    // geoContains() reads the ring as the whole sphere but the disc, and normalizing keeps that
    // region — it changes how the ring is wound, never which points belong to it.
    expect(windingArea(normalizePolygonWinding(inverted))).toBeCloseTo(0.9698, 3)
  })

  it('makes a hole out of a ring nested with the same winding', () => {
    // Two circles running the same way: even-odd semantics make an annulus, d3-geo's winding
    // rules make the whole outer disc.
    const annulus = feature([circle([0, 0], 20), circle([0, 0], 10)])
    expect(windingArea(annulus)).toBeCloseTo(0.0302 + 0.0076, 3)

    const normalized = normalizePolygonWinding(annulus)
    expect(windingArea(normalized)).toBeCloseTo(0.0302 - 0.0076, 3)
    expect(contains(normalized, [0, 15])).toBe(true)
    expect(contains(normalized, [0, 0])).toBe(false)
    expect(contains(normalized, [0, 30])).toBe(false)
  })

  it('handles contours running across the 180º seam', () => {
    const annulus = feature([circle([180, 0], 20), circle([180, 0], 10)])
    const normalized = normalizePolygonWinding(annulus)
    expect(windingArea(normalized)).toBeCloseTo(0.0302 - 0.0076, 3)
    expect(contains(normalized, [180, 15])).toBe(true)
    expect(contains(normalized, [180, 0])).toBe(false)
  })

  it('handles a region covering a pole', () => {
    const annulus = feature([circle([0, 90], 20), circle([0, 90], 10)])
    const normalized = normalizePolygonWinding(annulus)
    expect(windingArea(normalized)).toBeCloseTo(0.0302 - 0.0076, 3)
    expect(contains(normalized, [0, 75])).toBe(true)
    expect(contains(normalized, [0, 90])).toBe(false)
  })

  it('normalizes each polygon of a multi polygon', () => {
    const data = {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        geometry: {
          type: 'MultiPolygon',
          coordinates: [
            [circle([0, 0], 20), circle([0, 0], 10)],
            [circle([90, 0], 20), circle([90, 0], 10)]
          ]
        }
      }]
    } as any
    expect(windingArea(normalizePolygonWinding(data))).toBeCloseTo(2 * (0.0302 - 0.0076), 3)
  })
})
