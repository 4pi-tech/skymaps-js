import { Config } from '../types'
import { milkyWayConfig } from './milkyway'
import { dsosConfig } from './dsos'
import { starsConfig } from './stars'
import { planetsConfig } from './planets'
import { constellationsConfig } from './constellations'
import { linesConfig } from './lines'
import { backgroundConfig, daylightConfig, horizonConfig } from './other'

const defaultConfig: Config = {
  container: 'skymaps',   // ID of parent element, e.g. div
  keepOnTop: false,
  dataurl: '',

  projection: 'airy',
  projectionRatio: null, // Optional override for default projection ratio
  transform: 'equatorial', // Coordinate transformation: equatorial (default), ecliptic, galactic, supergalactic
  center: [0, 0, 0],
  follow: 'zenith',   // on which coordinates to center the map, default: zenith, if location enabled, otherwise center
  orientationfixed: true,  // Keep orientation angle the same as center[2]
  zoomlevel: null,    // initial zoom level 0...zoomextend; 0|null = default, 1 = 100%, 0 < x <= zoomextend
  zoomextend: 10,     // maximum zoom level
  adaptable: true,    // Sizes are increased with higher zoom-levels
  interactive: true,  // Enable zooming and rotation with mousewheel and dragging
  disableAnimations: false, // Disable all animations

  mw: milkyWayConfig,
  dsos: dsosConfig,
  stars: starsConfig,
  planets: planetsConfig,
  constellations: constellationsConfig,
  lines: linesConfig,
  background: backgroundConfig,
  horizon: horizonConfig,
  daylight: daylightConfig
}

export { defaultConfig }
