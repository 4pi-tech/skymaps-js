import { geoContains } from 'd3-geo'
import { GeoJsonData } from '../types'

// Normalizing spherical polygon winding.
//
// Contour data such as the Milky Way brightness levels is authored with "even-odd" semantics: a
// point belongs to the region when the meridian below it crosses an odd number of rings, whatever
// direction those rings run in. That is how d3-geo's geoContains() reads them, but not how
// geoPath() draws them: the canvas non-zero fill, and above all the clipping used by azimuthal
// projections, expect the spherical convention where every ring keeps the region on the same side
// (its right, d3-geo winding spherical polygons clockwise as seen from outside the sphere).
//
// Feeding unnormalized rings to geoPath() produces inverted fills: the clipping code decides from
// the ring winding whether a contour running off the visible disk should be closed along the clip
// circle, so a hole wound like an exterior ring makes the fill flood the sky and leaves the real
// contour blank. That is what made the Milky Way cover the whole map at some orientations.
//
// Normalizing is a purely geometric pass: probe points on either side of a ring and ask the
// polygon which side lies in the region. Contours are noisy — rings run alongside each other and
// enclose slivers thinner than any usable probe offset — so each ring is polled at several points
// spread along it and the majority decides.

const DEG = Math.PI / 180
const PI = Math.PI
const POLE_EPSILON = 1e-6
// Probe offset (radians) from the ring, capped to a tenth of the edge it sits on so that tiny
// contours are probed proportionally to their own size.
const MAX_PROBE_OFFSET = 1e-4
// Edges polled per ring, spread evenly along it.
const VOTES_PER_RING = 25
// Longitude buckets used to index the polygon's segments (see makeIndex).
const BUCKETS = 720
const BUCKET_WIDTH = 360 / BUCKETS

type Vec3 = [number, number, number]

// --- probe points -------------------------------------------------------

function toVector (point: number[]): Vec3 {
  const lon = point[0] * DEG
  const lat = point[1] * DEG
  const cosLat = Math.cos(lat)
  return [cosLat * Math.cos(lon), cosLat * Math.sin(lon), Math.sin(lat)]
}

function toCoordinates (v: Vec3): [number, number] {
  return [Math.atan2(v[1], v[0]) / DEG, Math.asin(Math.max(-1, Math.min(1, v[2]))) / DEG]
}

function normalized (v: Vec3): Vec3 | null {
  const n = Math.hypot(v[0], v[1], v[2])
  return n > 0 ? [v[0] / n, v[1] / n, v[2] / n] : null
}

function cross (a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}

function dot (a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

// The two points sitting just left and just right of the middle of the edge starting at `index`.
function edgeProbes (ring: number[][], index: number): [[number, number], [number, number]] | null {
  const a = toVector(ring[index])
  const b = toVector(ring[index + 1])
  const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  const middle = normalized([a[0] + b[0], a[1] + b[1], a[2] + b[2]])
  if (length === 0 || !middle) {
    return null
  }
  // Direction of travel, tangent to the sphere at the middle of the edge.
  const along = normalized([
    b[0] - middle[0] * dot(b, middle),
    b[1] - middle[1] * dot(b, middle),
    b[2] - middle[2] * dot(b, middle)
  ] as Vec3)
  if (!along) {
    return null
  }
  // `middle` is the outward normal there, so this points to the left of the travel direction.
  const sideways = cross(middle, along)
  const offset = Math.min(MAX_PROBE_OFFSET, length / 10)
  const left = normalized([
    middle[0] + sideways[0] * offset,
    middle[1] + sideways[1] * offset,
    middle[2] + sideways[2] * offset
  ] as Vec3)
  const right = normalized([
    middle[0] - sideways[0] * offset,
    middle[1] - sideways[1] * offset,
    middle[2] - sideways[2] * offset
  ] as Vec3)
  return (left && right) ? [toCoordinates(left), toCoordinates(right)] : null
}

// --- indexed containment ------------------------------------------------
//
// Thousands of probes against a polygon of tens of thousands of vertices is far too slow to run
// through geoContains() one at a time. Containment is decided by the parity of the ring crossings
// on the meridian running down from the point, so only the segments spanning that meridian matter:
// they are bucketed by longitude here, and looked up per probe. The parity rule below is d3-geo's
// own (polygonContains), minus the winding sign we have no use for; the constant it XORs the
// parity with — whether the south pole itself is inside — is read once from geoContains.

type PolygonIndex = {
  rings: number[][][]
  buckets: number[][]  // longitude bucket -> ring index, segment index, ring index, ...
  southPoleInside: boolean
}

function wrapLongitude (lon: number): number {
  const wrapped = (lon + 180) % 360
  return (wrapped < 0 ? wrapped + 360 : wrapped) - 180
}

function bucketOf (lon: number): number {
  const bucket = Math.floor((wrapLongitude(lon) + 180) / BUCKET_WIDTH)
  return Math.min(BUCKETS - 1, Math.max(0, bucket))
}

function addToBuckets (buckets: number[][], from: number, to: number, ring: number, segment: number) {
  for (let b = from; b <= to; b++) {
    buckets[b].push(ring, segment)
  }
}

function closed (ring: number[][]): boolean {
  const first = ring[0]
  const last = ring[ring.length - 1]
  return ring.length > 1 && first[0] === last[0] && first[1] === last[1]
}

function makeIndex (rings: number[][][]): PolygonIndex {
  const buckets: number[][] = new Array(BUCKETS)
  for (let b = 0; b < BUCKETS; b++) {
    buckets[b] = []
  }
  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r]
    // GeoJSON rings repeat their first point last; index every segment of a ring left open too.
    const segments = closed(ring) ? ring.length - 1 : ring.length
    for (let i = 0; i < segments; i++) {
      const lon0 = wrapLongitude(ring[i][0])
      const lon1 = wrapLongitude(ring[(i + 1) % ring.length][0])
      const low = bucketOf(Math.min(lon0, lon1))
      const high = bucketOf(Math.max(lon0, lon1))
      if (Math.abs(lon1 - lon0) > 180) {
        // The segment runs the short way across the antimeridian: it spans the buckets outside
        // [low, high], not inside.
        addToBuckets(buckets, high, BUCKETS - 1, r, i)
        addToBuckets(buckets, 0, low, r, i)
      } else {
        addToBuckets(buckets, low, high, r, i)
      }
    }
  }
  const index: PolygonIndex = { rings, buckets, southPoleInside: false }
  index.southPoleInside = calibrate(index)
  return index
}

// Whether the south pole lies in the region. d3-geo derives it from the polygon's total winding
// and signed area; rather than repeat that, read it back from geoContains() on a few points.
function calibrate (index: PolygonIndex): boolean {
  const polygon = { type: 'Polygon', coordinates: index.rings }
  const references: [number, number][] = [[0, 0], [90, 45], [-90, -45]]
  let votes = 0
  for (const reference of references) {
    const inside = geoContains(polygon, reference)
    votes += (inside !== crossingParity(index, reference)) ? 1 : -1
  }
  return votes > 0
}

// Parity of the ring crossings on the meridian arc running from `point` down to the south pole.
function crossingParity (index: PolygonIndex, point: [number, number]): boolean {
  const lambda = wrapLongitude(point[0]) * DEG
  const sinPhi = Math.sin(point[1] * DEG)
  const phi = sinPhi === 1 ? PI / 2 + POLE_EPSILON : sinPhi === -1 ? -PI / 2 - POLE_EPSILON : point[1] * DEG
  const normal: Vec3 = [Math.sin(lambda), -Math.cos(lambda), 0]
  const candidates = index.buckets[bucketOf(point[0])]
  let crossings = 0
  for (let k = 0; k < candidates.length; k += 2) {
    const ring = index.rings[candidates[k]]
    const point0 = ring[candidates[k + 1]]
    const point1 = ring[(candidates[k + 1] + 1) % ring.length]
    const lambda0 = wrapLongitude(point0[0]) * DEG
    const lambda1 = wrapLongitude(point1[0]) * DEG
    const delta = lambda1 - lambda0
    const sign = delta >= 0 ? 1 : -1
    const antimeridian = sign * delta > PI
    // Are the longitudes either side of the point's meridian?
    if ((antimeridian ? 1 : 0) ^ (lambda0 >= lambda ? 1 : 0) ^ (lambda1 >= lambda ? 1 : 0)) {
      const arc = normalized(cross(toVector(point0), toVector(point1)))
      if (!arc) {
        continue
      }
      const intersection = normalized(cross(normal, arc))
      if (!intersection) {
        continue
      }
      const phiArc = ((antimeridian ? 1 : 0) ^ (delta >= 0 ? 1 : 0) ? -1 : 1) * Math.asin(intersection[2])
      if (phi > phiArc || (phi === phiArc && (arc[0] || arc[1]))) {
        crossings ^= 1
      }
    }
  }
  return crossings === 1
}

function contains (index: PolygonIndex, point: [number, number]): boolean {
  return index.southPoleInside !== crossingParity(index, point)
}

// --- normalization ------------------------------------------------------

function normalizePolygon (rings: number[][][]): number[][][] {
  if (rings.length === 0) {
    return rings
  }
  const index = makeIndex(rings)
  return rings.map((ring) => {
    const edges = ring.length - 1
    if (edges <= 0) {
      return ring
    }
    const step = Math.max(1, Math.floor(edges / VOTES_PER_RING))
    let score = 0
    for (let i = 0; i < edges; i += step) {
      const probes = edgeProbes(ring, i)
      if (!probes) {
        continue
      }
      const leftInside = contains(index, probes[0])
      const rightInside = contains(index, probes[1])
      // Both probes on the same side of the region: this stretch of the ring tells us nothing.
      if (leftInside !== rightInside) {
        score += rightInside ? 1 : -1
      }
    }
    return score < 0 ? ring.slice().reverse() : ring
  })
}

export function normalizePolygonWinding (data: GeoJsonData): GeoJsonData {
  const features = (data.features || []).map((feature: any) => {
    const geometry = feature.geometry
    if (!geometry) {
      return feature
    }
    if (geometry.type === 'Polygon') {
      return { ...feature, geometry: { ...geometry, coordinates: normalizePolygon(geometry.coordinates) } }
    }
    if (geometry.type === 'MultiPolygon') {
      return {
        ...feature,
        geometry: { ...geometry, coordinates: geometry.coordinates.map(normalizePolygon) }
      }
    }
    return feature
  })
  return { ...data, features } as GeoJsonData
}
