export type SkymapThemeName = 'findingChart' | 'classicSky' | 'deepSpace' | 'nightVision' | 'blueprint'

export interface SkymapThemeDefinition {
  key: SkymapThemeName
  label: string
  description: string
}
