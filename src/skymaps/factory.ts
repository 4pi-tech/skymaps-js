import { select } from 'd3-selection'
import { defaultConfig } from './config'
import type { Config, Skymaps } from './types'
import { makeDataLoader } from './data'
import * as constants from './constants'
import { getSkymapThemeConfig, isSkymapThemeName } from './themes'

export const makeInitialSkymaps = function (partialConfig?: object): Skymaps {
  
  const fullConfig = getMergedConfig(defaultConfig, {
    theme: defaultConfig.theme,
    ...(partialConfig || {})
  })
  
  return {
    date: new Date(),
    location: { latitude: 0, longitude: 0 },
    zenith: [0, 0, 0],
    config: fullConfig,
    parentElement: null,
    projection: null,
    ready: false,
    setup: {
      scale: 1,
      pixelRatio: 1,
      container: { w: 0, h: 0 },
      canvas: { w: 0, h: 0, top: 0, left: 0 },
      zoom: { extent: constants.ZOOM_EXTENT, level: constants.ZOOM_LEVEL }
    },
    dataLoader: makeDataLoader(fullConfig.dataurl),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    redrawFrameId: null,
    tweenFrameId: null,
    drawComponents: {},
    customData: constants.EMPTY_CUSTOM_DATA,
    start: () => null,
    stop: () => null,
    updateConfig: () => null,
    setTheme: () => null,
    updateSizes: () => null,
    redraw: () => null,
    zoomBy: () => null,
    zoomTo: () => null,
    centerCoordinates: () => null,
    fitCoordinates: () => null,
    followZenith: () => null,
    setLocation: () => null,
    setDate: () => null,
    addCustomPoints: () => null,
    clearCustomPoints: () => null,
    addCustomLines: () => null,
    clearCustomLines: () => null,
    clearAllCustomData: () => null
  }
}

export function initCanvasAndContainer (sm: Skymaps) {
  // The parent is the element whose id is `config.container`, the one the
  // sizing reads too (update.ts, resizeCanvas). Every layer selector is built
  // from it, so two maps on one page each draw in their own element: with
  // the id fixed, a second map drew into the first one's.
  sm.parentElement = '#' + sm.config.container
  sm.canvas = select(sm.parentElement).append('canvas').style('position', 'relative')
  sm.ctx = sm.canvas.node().getContext('2d')
  sm.container = select(sm.parentElement).append('container')
}

// Deep-merge a dictionary of per-key style objects (e.g. dsos.symbols, planets.symbols) so a
// partial update of one entry's colour does not drop the sibling keys or the other properties
// (shape, stroke, letter, ...) of that entry.
function mergeStyleDict (master: any, partial: any): any {
  if (!partial) {
    return { ...master }
  }
  const result: any = { ...master }
  for (const key of Object.keys(partial)) {
    result[key] = { ...(master?.[key] || {}), ...partial[key] }
  }
  return result
}

function mergeConfigLayers (masterConfig: Config, partialConfig: any): Config {
  return {
    ...masterConfig,
    ...partialConfig,
    mw: {
      ...masterConfig.mw,
      ...partialConfig.mw,
      style: {
        ...masterConfig.mw.style,
        ...partialConfig.mw?.style,
      }
    },
    dsos: {
      ...masterConfig.dsos,
      ...partialConfig.dsos,
      style: {
        ...(masterConfig.dsos as any).style,
        ...partialConfig.dsos?.style,
      },
      nameStyle: {
        ...(masterConfig.dsos as any).nameStyle,
        ...partialConfig.dsos?.nameStyle,
      },
      symbols: mergeStyleDict((masterConfig.dsos as any).symbols, partialConfig.dsos?.symbols)
    },
    stars: {
      ...masterConfig.stars,
      ...partialConfig.stars,
      style: {
        ...masterConfig.stars.style,
        ...partialConfig.stars?.style,
      },
      designationStyle: {
        ...(masterConfig.stars as any).designationStyle,
        ...partialConfig.stars?.designationStyle,
      },
      propernameStyle: {
        ...(masterConfig.stars as any).propernameStyle,
        ...partialConfig.stars?.propernameStyle,
      }
    },
    planets: {
      ...masterConfig.planets,
      ...partialConfig.planets,
      symbols: mergeStyleDict(masterConfig.planets.symbols, partialConfig.planets?.symbols),
      symbolStyle: {
        ...masterConfig.planets.symbolStyle,
        ...partialConfig.planets?.symbolStyle,
      },
      nameStyle: {
        ...masterConfig.planets.nameStyle,
        ...partialConfig.planets?.nameStyle,
      }
    },
    constellations: {
      ...masterConfig.constellations,
      ...partialConfig.constellations,
      nameStyle: {
        ...masterConfig.constellations.nameStyle,
        ...partialConfig.constellations?.nameStyle,
      },
      lineStyle: {
        ...masterConfig.constellations.lineStyle,
        ...partialConfig.constellations?.lineStyle,
      },
      boundStyle: {
        ...masterConfig.constellations.boundStyle,
        ...partialConfig.constellations?.boundStyle,
      }
    },
    background: {
      ...masterConfig.background,
      ...partialConfig.background
    },
    horizon: {
      ...masterConfig.horizon,
      ...partialConfig.horizon
    },
    daylight: {
      ...masterConfig.daylight,
      ...partialConfig.daylight
    },
    cardinals: {
      ...masterConfig.cardinals,
      ...partialConfig.cardinals
    },
    customPoints: {
      ...masterConfig.customPoints,
      ...partialConfig.customPoints,
      markerStyle: {
        ...masterConfig.customPoints.markerStyle,
        ...partialConfig.customPoints?.markerStyle
      },
      capsuleStyle: {
        ...masterConfig.customPoints.capsuleStyle,
        ...partialConfig.customPoints?.capsuleStyle
      },
      textStyle: {
        ...masterConfig.customPoints.textStyle,
        ...partialConfig.customPoints?.textStyle
      }
    },
    customLines: {
      ...masterConfig.customLines,
      ...partialConfig.customLines,
      style: {
        ...masterConfig.customLines.style,
        ...partialConfig.customLines?.style
      },
      capsuleStyle: {
        ...masterConfig.customLines.capsuleStyle,
        ...partialConfig.customLines?.capsuleStyle
      },
      textStyle: {
        ...masterConfig.customLines.textStyle,
        ...partialConfig.customLines?.textStyle
      },
      icon: {
        ...masterConfig.customLines.icon,
        ...partialConfig.customLines?.icon
      }
    },
    lines: {
      ...masterConfig.lines,
      ...partialConfig.lines,
      graticule: {
        ...masterConfig.lines.graticule,
        ...partialConfig.lines?.graticule
      },
      equatorial: {
        ...masterConfig.lines.equatorial,
        ...partialConfig.lines?.equatorial
      },
      ecliptic: {
        ...masterConfig.lines.ecliptic,
        ...partialConfig.lines?.ecliptic
      },
      galactic: {
        ...masterConfig.lines.galactic,
        ...partialConfig.lines?.galactic
      },
      supergalactic: {
        ...masterConfig.lines.supergalactic,
        ...partialConfig.lines?.supergalactic
      }
    },
  }
}

export function getMergedConfig (masterConfig: Config, partialConfig: any): Config {
  if (!partialConfig) {
    return mergeConfigLayers(masterConfig, {})
  }
  const selectedTheme = partialConfig.theme
  if (selectedTheme !== undefined && !isSkymapThemeName(selectedTheme)) {
    throw new Error(`Unknown skymap theme "${String(selectedTheme)}".`)
  }

  let workingMasterConfig = masterConfig
  if (isSkymapThemeName(selectedTheme)) {
    workingMasterConfig = mergeConfigLayers(masterConfig, {
      ...getSkymapThemeConfig(selectedTheme),
      theme: selectedTheme
    })
  }

  const cleanPartialConfig = { ...partialConfig }
  delete cleanPartialConfig.theme

  const merged = mergeConfigLayers(workingMasterConfig, cleanPartialConfig)
  return isSkymapThemeName(selectedTheme)
    ? { ...merged, theme: selectedTheme }
    : merged
}
