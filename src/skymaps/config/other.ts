import { BackgroundConfig, DaylightConfig, HorizonConfig } from '../types'

export const backgroundConfig: BackgroundConfig = {
  fill: '#120450',
  opacity: 1,
  stroke: '#120450', // Outline
  thickness: 1.5
}

export const horizonConfig: HorizonConfig = {
  show: false,
  stroke: '#cccccc', // Line
  width: 1.0,
  fill: '#000000', // Area below horizon
  opacity: 0.4
}

export const daylightConfig: DaylightConfig = {
  show: false
}
