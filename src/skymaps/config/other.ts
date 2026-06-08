import { BackgroundConfig, CardinalsConfig, DaylightConfig, HorizonConfig } from '../types'

export const backgroundConfig: BackgroundConfig = {
  fill: '#ffffff',
  opacity: 1,
  stroke: '#120450', // Outline
  thickness: 1.5
}

export const horizonConfig: HorizonConfig = {
  show: true,
  stroke: '#111111', // Horizon line (drawn at full opacity, independent of the fill)
  width: 1.3,
  fill: '#000000', // Area below horizon (drawn faintly, see opacity)
  opacity: 0.1
}

export const daylightConfig: DaylightConfig = {
  show: false
}

// Cardinal direction markers (N / E / 180º / 270º) and azimuth ticks drawn around the
// horizon edge of a zenith-centred map. Off by default; positions are computed from the
// current date/location, so the map must have those set for them to appear.
export const cardinalsConfig: CardinalsConfig = {
  show: false,
  stroke: '#9aa0a6',
  fill: '#6b7177',
  font: '12px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',
  opacity: 1,
  northLabel: 'N',
  eastLabel: 'E'
}
