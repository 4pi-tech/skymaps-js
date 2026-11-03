import { describe, expect, it } from 'vitest'
import { inView } from './helpers'
import { drawStars } from './components'

describe('inView', () => {
  it('shows one hemisphere around the centre on a clipping projection', () => {
    expect(inView(true, 0, 0, 30, 20)).toBe(true)
    expect(inView(true, 0, 0, 180, 0)).toBe(false)
  })

  it('shows the whole sphere on a projection that does not clip', () => {
    expect(inView(false, 0, 0, 180, 0)).toBe(true)
    expect(inView(undefined, 180, 0, 0, -89)).toBe(true)
  })
})

/** Just enough of a Skymaps instance for drawStars: a recording canvas and three stars. */
function fakeSkymap (clip: boolean | undefined, limit: number) {
  const arcs: number[][] = []
  const ctx = new Proxy({ arc: (x: number, y: number) => { arcs.push([x, y]) } } as Record<string, unknown>, {
    get: (target, key) => key in target ? target[key as string] : () => undefined,
    set: () => true
  })
  const star = (id: number, lon: number, lat: number, mag: number) => ({
    type: 'Feature', id, properties: { mag, bv: NaN }, geometry: { type: 'Point', coordinates: [lon, lat] }
  })
  const sm = {
    ctx,
    projection: { clip },
    config: { center: [0, 0], stars: { limit, style: { fill: '#fff' }, colors: false, scale: 1, size: 7, exponent: -0.28, labelScale: 1, designation: false, propername: false } },
    drawParams: { adapt: 1 },
    drawComponents: { stars: [star(1, 10, 10, 2), star(2, 170, -10, 3), star(3, 20, 5, 7)] },
    dataLoader: { data: {} },
    mapGeoProjection: (coords: number[]) => coords
  }
  return { sm, arcs }
}

describe('drawStars', () => {
  it('draws every star brighter than the limit on a full-sky (non-clipping) projection', () => {
    const { sm, arcs } = fakeSkymap(undefined, 6)
    drawStars(sm as never)
    expect(arcs).toEqual([[10, 10], [170, -10]])
  })

  it('still hides the far hemisphere on a clipping projection', () => {
    const { sm, arcs } = fakeSkymap(true, 6)
    drawStars(sm as never)
    expect(arcs).toEqual([[10, 10]])
  })
})
