import { Config } from '../types'
import { milkyWayConfig } from './milkyway'
import { dsosConfig } from './dsos'
import { starsConfig } from './stars'
import { planetsConfig } from './planets'
import { constellationsConfig } from './constellations'
import { linesConfig } from './lines'
import { backgroundConfig, cardinalsConfig, daylightConfig, horizonConfig } from './other'
import { customLinesConfig, customPointsConfig } from './custom'
import { defaultSkymapTheme } from '../themes'

const defaultConfig: Config = {
  container: 'onekiloparsec-skymaps-js',   // ID of parent element, e.g. div
  keepOnTop: true,
  dataurl: 'https://statics.arcsecond.io/data/skymaps/',
  theme: defaultSkymapTheme,
  
  projection: 'airy',
  projectionRatio: null, // Optional override for default projection ratio
  transform: 'equatorial', // Coordinate transformation: equatorial (default), ecliptic, galactic, supergalactic
  center: [0, 0, 0],
  follow: 'zenith',   // on which coordinates to center the map, default: zenith, if location enabled, otherwise center
  orientationfixed: true,  // Keep orientation angle the same as center[2]
  adaptable: true,    // Sizes are increased with higher zoom-levels
  interactive: true,  // Enable zooming and rotation with mousewheel and dragging
  flipEastWest: false, // Mirror the map horizontally (move East to the other side)
  dragLimit: 0, // 0 = locked. >0 enables a bounded drag-to-recenter (North kept up), up to this many degrees from the zenith

  mw: milkyWayConfig,
  dsos: dsosConfig,
  stars: starsConfig,
  planets: planetsConfig,
  constellations: constellationsConfig,
  lines: linesConfig,
  background: backgroundConfig,
  horizon: horizonConfig,
  daylight: daylightConfig,
  cardinals: cardinalsConfig,
  customPoints: customPointsConfig,
  customLines: customLinesConfig
}

export { defaultConfig }
