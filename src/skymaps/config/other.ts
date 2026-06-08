import { BackgroundConfig, DaylightConfig, HorizonConfig } from '../types'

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
