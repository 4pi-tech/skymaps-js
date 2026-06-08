import { Skymaps } from '../types'

export function clearClassesDrawing (sm: Skymaps, classes: string[]) {
  for (let klass of classes) {
    sm.container.selectAll(sm.parentElement + ' .' + klass).remove()
  }
}

export function clearGraticuleDrawing (sm: Skymaps) {
  clearClassesDrawing(sm, ['graticule', 'graticule_lon', 'graticule_lat'])
}

export function clearPlaneLinesDrawing (sm: Skymaps) {
  clearClassesDrawing(sm, Object.keys(sm.config.lines).filter(k => k !== 'graticule'))
}

export function clearMilkyWayDrawing (sm: Skymaps) {
  sm.drawComponents.mwFeatures = []
  sm.drawComponents.mwFeaturesReversed = []
  clearClassesDrawing(sm, ['mw', 'mwbg'])
}

export function clearConstellationNamesDrawing (sm: Skymaps) {
  clearClassesDrawing(sm, ['constname'])
}

export function clearConstellationBordersDrawing (sm: Skymaps) {
  clearClassesDrawing(sm, ['boundaryline'])
}

export function clearConstellationLinesDrawing (sm: Skymaps) {
  clearClassesDrawing(sm, ['constline'])
}

export function clearStarsDrawing (sm: Skymaps) {
  sm.drawComponents.stars = []
  clearClassesDrawing(sm, ['star'])
}

export function clearDSODrawing (sm: Skymaps) {
  sm.drawComponents.dsos = []
  clearClassesDrawing(sm, ['dso'])
}

export function clearPlanetDrawing (sm: Skymaps) {
  clearClassesDrawing(sm, ['planet'])
}

export function clearCustomDrawing (sm: Skymaps, attrName: string) {
  clearClassesDrawing(sm, [attrName])
}
