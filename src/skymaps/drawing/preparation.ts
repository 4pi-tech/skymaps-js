// @ts-ignore
import d3 from '../libs/d3'
import '../libs/d3.geo.zoom'
import '../libs/d3.geo.projection'
import { GeoJsonData, Skymaps } from '../types'
import {
  POLES_COORDS,
  prepareMWBackground,
  prepareOriginKeplerData,
  preparePlanetKeplerData,
  transformCoordinates,
  transformData
} from '../data'
import { refreshDrawParams } from './globals'
import { getGridValues } from './helpers'
import {
  clearConstellationBordersDrawing,
  clearConstellationLinesDrawing,
  clearConstellationNamesDrawing,
  clearDSODrawing,
  clearGraticuleDrawing,
  clearMilkyWayDrawing,
  clearPlaneLinesDrawing,
  clearPlanetDrawing,
  clearStarsDrawing
} from './clears'

export async function prepareDrawing (sm: Skymaps) {
  refreshDrawParams(sm)
  
  if (!sm.ready) {
    // --- permanent ---
    prepareOutlineDrawing(sm)
    prepareBackgroundDrawing(sm)
  }
  
  if (sm.config.mw.show) {
    const mwData = await sm.dataLoader.fetchData('mw')
    const transformedMWData = transformData(sm.config.transform, mwData)
    prepareMilkyWayDrawing(sm, transformedMWData)
  } else {
    clearMilkyWayDrawing(sm)
  }
  if (sm.config.lines.graticule.show) {
    prepareGraticuleDrawing(sm)
  } else {
    clearGraticuleDrawing(sm)
  }
  clearPlaneLinesDrawing(sm)
  preparePlaneLinesDrawing(sm)
  if (sm.config.constellations.bounds) {
    const constellationBordersData = await sm.dataLoader.fetchData('constellations.borders')
    const transformedConstellationBordersData = transformData(sm.config.transform, constellationBordersData)
    prepareConstellationBordersDrawing(sm, transformedConstellationBordersData)
  } else {
    clearConstellationBordersDrawing(sm)
  }
  if (sm.config.constellations.lines) {
    const constellationLinesData = await sm.dataLoader.fetchData('constellations.lines')
    const transformedConstellationLinesData = transformData(sm.config.transform, constellationLinesData)
    prepareConstellationLinesDrawing(sm, transformedConstellationLinesData)
  } else {
    clearConstellationLinesDrawing(sm)
  }
  if (sm.config.constellations.names) {
    const constellationNamesData = await sm.dataLoader.fetchData('constellations')
    const transformedConstellationNamesData = transformData(sm.config.transform, constellationNamesData)
    prepareConstellationNamesDrawing(sm, transformedConstellationNamesData)
  } else {
    clearConstellationNamesDrawing(sm)
  }
  if (sm.config.stars.show) {
    const starsData = await sm.dataLoader.fetchData(sm.config.stars.data)
    const transformedStarsData = transformData(sm.config.transform, starsData)
    prepareStarsDrawing(sm, transformedStarsData)
    await sm.dataLoader.fetchData('starnames')
  } else {
    clearStarsDrawing(sm)
  }
  if (sm.config.dsos.show) {
    const dsosData = await sm.dataLoader.fetchData('dsos.bright')
    const transformedDSOsData = transformData(sm.config.transform, dsosData)
    prepareDSOsDrawing(sm, transformedDSOsData)
    await sm.dataLoader.fetchData('dsonames')
  } else {
    clearDSODrawing(sm)
  }
  // Always clear planets first
  clearPlanetDrawing(sm)
  sm.dataLoader.origin = prepareOriginKeplerData()
  if (sm.config.planets.show) {
    const planetsData = await sm.dataLoader.fetchData('planets')
    const transformedPlanetsData = transformData(sm.config.transform, planetsData)
    const data = preparePlanetKeplerData(transformedPlanetsData, sm.config)
    preparePlanetsDrawing(sm, data)
  }
}

// --- PERMANENT ---

export function prepareOutlineDrawing (sm: Skymaps) {
  const args = (sm.config.transform === 'equatorial') ? [15, 10] : [10, 10]
  sm.drawComponents.graticule = d3.geo.graticule().minorStep(args)
  
  if (sm.container.selectAll(sm.parentElement + ' .outline').empty()) {
    sm.container
      .append('path')
      // @ts-ignore
      .datum(sm.drawComponents.graticule!.outline)
      .attr('class', 'outline')
  }
}

export function prepareBackgroundDrawing (sm: Skymaps) {
  if (sm.container.selectAll(sm.parentElement + ' .horizon').empty()) {
    sm.drawComponents.horizon = d3.geo.circle().angle([90])
    sm.container
      .append('path')
      .datum(sm.drawComponents.horizon)
      .attr('class', 'horizon')
  }
  
  if (sm.container.selectAll(sm.parentElement + ' .daylight').empty()) {
    sm.drawComponents.daylight = d3.geo.circle().angle([179.9])
    sm.container
      .append('path')
      .datum(sm.drawComponents.daylight)
      .attr('class', 'daylight')
  }
}

// --- CUSTOMIZABLE ---

export function prepareGraticuleDrawing (sm: Skymaps) {
  if (!sm.container.selectAll(sm.parentElement + ' .graticule').empty()) {
    return
  }
  
  if (Object.keys(sm.config.lines).includes('graticule') && sm.config.lines.graticule.show) {
    sm.container
      .append('path')
      .datum(sm.drawComponents.graticule)
      .attr('class', 'graticule')
    
    if ('lon' in sm.config.lines.graticule && sm.config.lines.graticule.lon.pos.length > 0) {
      sm.container
        .selectAll(sm.parentElement + ' .gridvalues_lon')
        .data(getGridValues('lon', sm.config.lines.graticule.lon.pos, sm.config))
        .enter()
        .append('path')
        .attr('class', 'graticule_lon')
    }
    
    if ('lat' in sm.config.lines.graticule && sm.config.lines.graticule.lat.pos.length > 0) {
      sm.container
        .selectAll(sm.parentElement + ' .gridvalues_lat')
        .data(getGridValues('lat', sm.config.lines.graticule.lat.pos, sm.config))
        .enter()
        .append('path')
        .attr('class', 'graticule_lat')
    }
  }
}

export function preparePlaneLinesDrawing (sm: Skymaps) {
  for (let key in sm.config.lines) {
    if (key === 'graticule') {
      continue
    }
    if (sm.container.selectAll(sm.parentElement + ' .' + key).empty()) {
      sm.container
        .append('path')
        .datum(d3.geo.circle().angle([90]).origin(transformCoordinates('Point', POLES_COORDS[key], sm.config.transform)))
        .attr('class', key)
    }
  }
}

export function prepareMilkyWayDrawing (sm: Skymaps, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .mw').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .mway')
      .data(data.features)
      .enter()
      .append('path')
      .attr('class', 'mw')
  }
  
  if (sm.container.selectAll(sm.parentElement + ' .mwbg').empty()) {
    const mwDataBackground = prepareMWBackground(data)
    sm.container
      .selectAll(sm.parentElement + ' .mwaybg')
      .data(mwDataBackground.features)
      .enter()
      .append('path')
      .attr('class', 'mwbg')
  }
}

export function prepareConstellationNamesDrawing (sm: Skymaps, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .constname').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .constnames')
      .data(data.features)
      .enter()
      .append('text')
      .attr('class', 'constname')
  }
}

export function prepareConstellationBordersDrawing (sm: Skymaps, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .boundaryline').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .bounds')
      .data(data.features)
      .enter()
      .append('path')
      .attr('class', 'boundaryline')
  }
}

export function prepareConstellationLinesDrawing (sm: Skymaps, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .lines').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .lines')
      .data(data.features)
      .enter()
      .append('path')
      .attr('class', 'constline')
  }
}

export function prepareStarsDrawing (sm: Skymaps, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .star').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .stars')
      .data(data.features)
      .enter()
      .append('path')
      .attr('class', 'star')
  }
}

export function prepareDSOsDrawing (sm: Skymaps, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .dso').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .dsos')
      .data(data.features)
      .enter()
      .append('path')
      .attr('class', 'dso')
  }
}

export function preparePlanetsDrawing (sm: Skymaps, data: any) {
  if (sm.container.selectAll(sm.parentElement + ' .planet').empty()) {
    sm.container
      .selectAll(sm.parentElement + ' .planets')
      .data(data)
      .enter()
      .append('path')
      .attr('class', 'planet')
  }
}

export function prepareCustomDrawing (sm: Skymaps, className: string, attrName: string, data: GeoJsonData) {
  if (sm.container.selectAll(sm.parentElement + ' .' + attrName).empty()) {
    sm.container
      .selectAll(sm.parentElement + ' ' + className)
      .data(data.features)
      .enter()
      .append('path')
      .attr('class', attrName)
  }
}
