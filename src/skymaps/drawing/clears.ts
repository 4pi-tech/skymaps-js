// @ts-ignore
import d3 from '../libs/d3'
import '../libs/d3.geo.zoom'
import '../libs/d3.geo.projection'
import { Skymap } from '../types'

export function clearClassesDrawing (sm: Skymap, classes: string[]) {
  for (let klass of classes) {
    sm.container.selectAll(sm.parentElement + ' .' + klass).remove()
  }
}

export function clearGraticuleDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['graticule', 'graticule_lon', 'graticule_lat'])
}

export function clearPlaneLinesDrawing (sm: Skymap) {
  clearClassesDrawing(sm, Object.keys(sm.config.lines).filter(k => k !== 'graticule'))
}

export function clearMilkyWayDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['mw', 'mwbg'])
}

export function clearConstellationNamesDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['constname'])
}

export function clearConstellationBordersDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['boundaryline'])
}

export function clearConstellationLinesDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['constline'])
}

export function clearStarsDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['star'])
}

export function clearDSODrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['dso'])
}

export function clearPlanetDrawing (sm: Skymap) {
  clearClassesDrawing(sm, ['planet'])
}

export function clearCustomDrawing (sm: Skymap, attrName: string) {
  clearClassesDrawing(sm, [attrName])
}
