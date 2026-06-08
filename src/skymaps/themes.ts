import type { Config, SkymapThemeDefinition, SkymapThemeName } from './types'

const STAR_DESIGNATION_FONT = '11px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif'
const STAR_PROPERNAME_FONT = '13px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif'
const DSO_NAME_FONT = '11px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif'
const GRID_FONT = '10px \'Lucida Sans Unicode\', Helvetica, Arial, sans-serif'
const PLANET_SYMBOL_FONT = 'bold 20px \'DejaVu Sans Mono\', \'Arial Unicode MS\', sans-serif'
const PLANET_NAME_FONT = '14px \'Lucida Sans Unicode\', \'DejaVu Sans\', sans-serif'
const CUSTOM_POINT_TEXT_FONT = '15px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif'
const CONSTELLATION_FONTS = [
  '14px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',
  '13px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',
  '12px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif'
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
  customPointStroke: string
  customPointFill: string
  customCapsuleFill: string
  customCapsuleStroke: string
  customText: string
  customLineStroke: string
  customLineFill: string
  customLineCapsuleFill: string
  customLineCapsuleStroke: string
  customLineText: string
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
      lineStyle: { stroke: palette.constellations, width: 1.3, opacity: 0.55 },
      boundStyle: { stroke: palette.constellations, width: 1.0, opacity: 0.45, dash: [4, 4] }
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
    },
    customPoints: {
      markerStyle: {
        fillStyle: palette.customPointFill,
        strokeStyle: palette.customPointStroke,
        lineWidth: 1.4
      },
      capsuleStyle: {
        fillStyle: palette.customCapsuleFill,
        strokeStyle: palette.customCapsuleStroke,
        lineWidth: 1.1,
        globalAlpha: 0.93
      },
      textStyle: {
        fillStyle: palette.customText,
        font: CUSTOM_POINT_TEXT_FONT,
        textAlign: 'center',
        textBaseline: 'middle'
      },
      labelHeight: 20,
      labelPaddingX: 8,
      labelOffsetY: 12
    },
    customLines: {
      style: {
        fillStyle: palette.customLineFill,
        strokeStyle: palette.customLineStroke,
        lineWidth: 2.4
      },
      capsuleStyle: {
        fillStyle: palette.customLineCapsuleFill,
        strokeStyle: palette.customLineCapsuleStroke,
        lineWidth: 1,
        globalAlpha: 0.93
      },
      textStyle: {
        fillStyle: palette.customLineText,
        font: '13px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif',
        textAlign: 'center',
        textBaseline: 'middle'
      },
      labelHeight: 16,
      labelPaddingX: 6,
      labelShiftX: -12,
      labelShiftY: 10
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
      planetLabels: '#707070',
      customPointStroke: '#4f6a8f',
      customPointFill: 'transparent',
      customCapsuleFill: '#f3f8ff',
      customCapsuleStroke: '#4f6a8f',
      customText: '#25384f',
      customLineStroke: '#4f6a8f',
      customLineFill: '#4f6a8f',
      customLineCapsuleFill: '#f3f8ff',
      customLineCapsuleStroke: '#4f6a8f',
      customLineText: '#25384f'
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
      planetLabels: '#f2d06d',
      customPointStroke: '#f2d06d',
      customPointFill: 'transparent',
      customCapsuleFill: '#081c3f',
      customCapsuleStroke: '#f2d06d',
      customText: '#f8e7a8',
      customLineStroke: '#f2d06d',
      customLineFill: '#f2d06d',
      customLineCapsuleFill: '#081c3f',
      customLineCapsuleStroke: '#f2d06d',
      customLineText: '#f8e7a8'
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
      planetLabels: '#82d6f3',
      customPointStroke: '#74ddff',
      customPointFill: 'transparent',
      customCapsuleFill: '#041120',
      customCapsuleStroke: '#74ddff',
      customText: '#b8ecff',
      customLineStroke: '#74ddff',
      customLineFill: '#74ddff',
      customLineCapsuleFill: '#041120',
      customLineCapsuleStroke: '#74ddff',
      customLineText: '#b8ecff'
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
      planetLabels: '#d96666',
      customPointStroke: '#ff7a7a',
      customPointFill: 'transparent',
      customCapsuleFill: '#250000',
      customCapsuleStroke: '#ff7a7a',
      customText: '#ff9a9a',
      customLineStroke: '#ff7a7a',
      customLineFill: '#ff7a7a',
      customLineCapsuleFill: '#250000',
      customLineCapsuleStroke: '#ff7a7a',
      customLineText: '#ff9a9a'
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
      planetLabels: '#3d5e97',
      customPointStroke: '#2f5f9d',
      customPointFill: 'transparent',
      customCapsuleFill: '#fafdff',
      customCapsuleStroke: '#2f5f9d',
      customText: '#224872',
      customLineStroke: '#2f5f9d',
      customLineFill: '#2f5f9d',
      customLineCapsuleFill: '#fafdff',
      customLineCapsuleStroke: '#2f5f9d',
      customLineText: '#224872'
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
