import type { Config, SkymapThemeDefinition, SkymapThemeName } from './types'

const STAR_DESIGNATION_FONT = '11px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif'
const STAR_PROPERNAME_FONT = '13px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif'
const DSO_NAME_FONT = '11px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif'
const GRID_FONT = '10px \'Lucida Sans Unicode\', Helvetica, Arial, sans-serif'
const PLANET_SYMBOL_FONT = 'bold 20px \'DejaVu Sans Mono\', \'Arial Unicode MS\', sans-serif'
const PLANET_NAME_FONT = '14px \'Lucida Sans Unicode\', \'DejaVu Sans\', sans-serif'
const CONSTELLATION_FONTS = [
  '24px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',
  '22px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',
  '21px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif'
]

type ThemePalette = {
  background: string
  outline: string
  milkyWay: string
  milkyWayOpacity: number
  starsColored: boolean
  starDefault: string
  starLabels: string
  dsosColored: boolean
  dsoDefault: string
  dsoLabels: string
  constellations: string
  graticule: string
  graticuleLabels: string
  equatorial: string
  ecliptic: string
  galactic: string
  supergalactic: string
  horizonStroke: string
  horizonFill: string
  horizonOpacity: number
  planetLabels: string
}

type ThemeConfig = Record<string, any>

function makeThemeConfig (palette: ThemePalette): ThemeConfig {
  return {
    background: { fill: palette.background, opacity: 1, stroke: palette.outline, thickness: 1.5 },
    mw: { show: true, style: { fill: palette.milkyWay, opacity: palette.milkyWayOpacity } },
    horizon: { show: true, stroke: palette.horizonStroke, width: 1, fill: palette.horizonFill, opacity: palette.horizonOpacity },
    stars: {
      colors: palette.starsColored,
      style: { fill: palette.starDefault, opacity: 1 },
      designationStyle: { fill: palette.starLabels, font: STAR_DESIGNATION_FONT, align: 'left', baseline: 'top' },
      propernameStyle: { fill: palette.starLabels, font: STAR_PROPERNAME_FONT, align: 'right', baseline: 'bottom' }
    },
    dsos: {
      colors: palette.dsosColored,
      style: { fill: palette.dsoDefault, stroke: palette.dsoDefault, width: 2, opacity: 1 },
      nameStyle: { fill: palette.dsoLabels, font: DSO_NAME_FONT, align: 'left', baseline: 'bottom' }
    },
    constellations: {
      nameStyle: { fill: palette.constellations, align: 'center', baseline: 'middle', font: CONSTELLATION_FONTS },
      lineStyle: { stroke: palette.constellations, width: 3.2, opacity: 0.55 },
      boundStyle: { stroke: palette.constellations, width: 2.6, opacity: 0.45, dash: [4, 4] }
    },
    lines: {
      graticule: {
        show: true,
        stroke: palette.graticule,
        width: 0.6,
        opacity: 0.75,
        lon: { pos: [], fill: palette.graticuleLabels, font: GRID_FONT },
        lat: { pos: [], fill: palette.graticuleLabels, font: GRID_FONT }
      },
      equatorial: { show: true, stroke: palette.equatorial, width: 1.3, opacity: 0.75 },
      ecliptic: { show: true, stroke: palette.ecliptic, width: 1.3, opacity: 0.75 },
      galactic: { show: false, stroke: palette.galactic, width: 1.3, opacity: 0.7 },
      supergalactic: { show: false, stroke: palette.supergalactic, width: 1.3, opacity: 0.7 }
    },
    planets: {
      symbolStyle: {
        fill: palette.planetLabels,
        opacity: 1,
        font: PLANET_SYMBOL_FONT,
        align: 'center',
        baseline: 'middle'
      },
      nameStyle: {
        fill: palette.planetLabels,
        font: PLANET_NAME_FONT,
        align: 'right',
        baseline: 'top'
      }
    }
  }
}

const themeMap: Record<SkymapThemeName, SkymapThemeDefinition & { config: ThemeConfig }> = {
  findingChart: {
    key: 'findingChart',
    label: 'Finding Chart',
    description: 'Flat grayscale foundation with subtle object colors for practical finder charts.',
    config: makeThemeConfig({
      background: '#f7f7f7',
      outline: '#5f5f5f',
      milkyWay: '#b7c6d8',
      milkyWayOpacity: 0.13,
      starsColored: true,
      starDefault: '#666666',
      starLabels: '#646a72',
      dsosColored: true,
      dsoDefault: '#6f6f6f',
      dsoLabels: '#5f6469',
      constellations: '#707070',
      graticule: '#c9c9c9',
      graticuleLabels: '#999999',
      equatorial: '#8d8d8d',
      ecliptic: '#8aa08a',
      galactic: '#b9b9b9',
      supergalactic: '#c9c9c9',
      horizonStroke: '#8e8e8e',
      horizonFill: '#aeb4b8',
      horizonOpacity: 0.09,
      planetLabels: '#707070'
    })
  },
  classicSky: {
    key: 'classicSky',
    label: 'Classic Sky',
    description: 'Dark blue sky with colored stars and DSOs plus warm constellation overlays.',
    config: makeThemeConfig({
      background: '#071d44',
      outline: '#e4ebff',
      milkyWay: '#b7c8ff',
      milkyWayOpacity: 0.16,
      starsColored: true,
      starDefault: '#f4f7ff',
      starLabels: '#a8bde9',
      dsosColored: true,
      dsoDefault: '#f1b6d8',
      dsoLabels: '#f3c8de',
      constellations: '#f2d06d',
      graticule: '#5073ad',
      graticuleLabels: '#86a5de',
      equatorial: '#eaa34f',
      ecliptic: '#8ad38f',
      galactic: '#d88888',
      supergalactic: '#c688d8',
      horizonStroke: '#9cb6ec',
      horizonFill: '#000813',
      horizonOpacity: 0.2,
      planetLabels: '#f2d06d'
    })
  },
  deepSpace: {
    key: 'deepSpace',
    label: 'Deep Space',
    description: 'High-contrast navy background with cool cyan accents and vivid objects.',
    config: makeThemeConfig({
      background: '#020915',
      outline: '#7cbcf8',
      milkyWay: '#80aaf0',
      milkyWayOpacity: 0.17,
      starsColored: true,
      starDefault: '#f2fbff',
      starLabels: '#8dc4e4',
      dsosColored: true,
      dsoDefault: '#90e1ff',
      dsoLabels: '#78d0f1',
      constellations: '#67d6ff',
      graticule: '#1f4f7f',
      graticuleLabels: '#5f8fb8',
      equatorial: '#58d0f0',
      ecliptic: '#81dda7',
      galactic: '#7aa6dc',
      supergalactic: '#8a7fd2',
      horizonStroke: '#3b5e86',
      horizonFill: '#000000',
      horizonOpacity: 0.22,
      planetLabels: '#82d6f3'
    })
  },
  nightVision: {
    key: 'nightVision',
    label: 'Night Vision',
    description: 'Red-dominant palette designed to preserve dark adaptation during observing.',
    config: makeThemeConfig({
      background: '#120000',
      outline: '#8c2b2b',
      milkyWay: '#e86a6a',
      milkyWayOpacity: 0.07,
      starsColored: false,
      starDefault: '#e26d6d',
      starLabels: '#c14f4f',
      dsosColored: false,
      dsoDefault: '#af4747',
      dsoLabels: '#d46c6c',
      constellations: '#ff6f6f',
      graticule: '#4a1d1d',
      graticuleLabels: '#763434',
      equatorial: '#ab4747',
      ecliptic: '#c05858',
      galactic: '#944040',
      supergalactic: '#8f3636',
      horizonStroke: '#7a2f2f',
      horizonFill: '#050000',
      horizonOpacity: 0.26,
      planetLabels: '#d96666'
    })
  },
  blueprint: {
    key: 'blueprint',
    label: 'Blueprint',
    description: 'Soft blue-white print style for educational overlays and daytime presentations.',
    config: makeThemeConfig({
      background: '#edf5ff',
      outline: '#3f619d',
      milkyWay: '#9bc3f0',
      milkyWayOpacity: 0.16,
      starsColored: false,
      starDefault: '#2f4976',
      starLabels: '#3f6095',
      dsosColored: false,
      dsoDefault: '#4f72ac',
      dsoLabels: '#4a6ca3',
      constellations: '#2d538f',
      graticule: '#aac1e3',
      graticuleLabels: '#6f8fbc',
      equatorial: '#5173ae',
      ecliptic: '#6f8dc0',
      galactic: '#7f8cb9',
      supergalactic: '#8f8ec8',
      horizonStroke: '#6d88b8',
      horizonFill: '#d4e2f4',
      horizonOpacity: 0.24,
      planetLabels: '#3d5e97'
    })
  }
}

export const defaultSkymapTheme: SkymapThemeName = 'findingChart'

export const skymapThemes: SkymapThemeDefinition[] = (Object.keys(themeMap) as SkymapThemeName[])
  .map((key) => {
    const { config, ...meta } = themeMap[key]
    return meta
  })

export function isSkymapThemeName (value: unknown): value is SkymapThemeName {
  return typeof value === 'string' && value in themeMap
}

export function getSkymapThemeConfig (name: SkymapThemeName): Partial<Config> {
  return JSON.parse(JSON.stringify(themeMap[name].config)) as Partial<Config>
}
