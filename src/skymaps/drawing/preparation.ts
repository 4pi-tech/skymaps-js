// @ts-ignore
import d3 from '../libs/d3'
import '../libs/d3.geo.zoom'
import '../libs/d3.geo.projection'
import { GeoJsonData, Skymap } from '../types'
import { getGridValues, POLES_COORDS, prepareMWBackground, transformCoordinates } from '../data'
import { clearCanvas, drawOutline, refreshDrawParams } from './draw'

export function prepareDrawing (sm: Skymap) {
  clearCanvas(sm)
  refreshDrawParams(sm)
  if (!sm.started) {
    prepareBackgroundDrawing(sm)
    preparePlaneLinesDrawing(sm)
    prepareGraticuleDrawing(sm)
  }
  drawOutline(sm)
}

export function prepareBackgroundDrawing (sm: Skymap) {
  sm.drawComponents.circle = d3.geo.circle().angle([90])
  sm.drawComponents.daylight = d3.geo.circle().angle([179.9])
  sm.container.append('path').datum(sm.drawComponents.circle).attr('class', 'horizon')
  sm.container.append('path').datum(sm.drawComponents.daylight).attr('class', 'daylight')
}

export function prepareGraticuleDrawing (sm: Skymap) {
  const args = (sm.config.transform === 'equatorial') ? [15, 10] : [10, 10]
  sm.drawComponents.graticule = d3.geo.graticule().minorStep(args)

  sm.container
    .append('path')
    // @ts-ignore
    .datum(sm.drawComponents.graticule!.outline)
    .attr('class', 'outline')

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

export function preparePlaneLinesDrawing (sm: Skymap) {
  for (let key in sm.config.lines) {
    if (key === 'graticule') {
      continue
    }
    sm.container
      .append('path')
      .datum(d3.geo.circle().angle([90]).origin(transformCoordinates('Point', POLES_COORDS[key], sm.config.transform)))
      .attr('class', key)
  }
}


export function prepareMilkyWayDrawing (sm: Skymap, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' .mway')
    .data(data.features)
    .enter()
    .append('path')
    .attr('class', 'mw')

  const mwDataBackground = prepareMWBackground(data)
  sm.container
    .selectAll(sm.parentElement + ' .mwaybg')
    .data(mwDataBackground.features)
    .enter()
    .append('path')
    .attr('class', 'mwbg')
}

export function prepareConstellationNamesDrawing (sm: Skymap, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' .constnames')
    .data(data.features)
    .enter()
    .append('text')
    .attr('class', 'constname')
}

export function prepareConstellationBordersDrawing (sm: Skymap, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' .bounds')
    .data(data.features)
    .enter()
    .append('path')
    .attr('class', 'boundaryline')
}

export function prepareConstellationLinesDrawing (sm: Skymap, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' .lines')
    .data(data.features)
    .enter()
    .append('path')
    .attr('class', 'constline')
}

export function prepareStarsDrawing (sm: Skymap, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' .stars')
    .data(data.features)
    .enter()
    .append('path')
    .attr('class', 'star')
}

export function prepareDSOsDrawing (sm: Skymap, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' .dsos')
    .data(data.features)
    .enter()
    .append('path')
    .attr('class', 'dso')
}

export function preparePlanetsDrawing (sm: Skymap, data: any) {
  sm.container
    .selectAll(sm.parentElement + ' .planets')
    .data(data)
    .enter()
    .append('path')
    .attr('class', 'planet')
}

export function prepareCustomDrawing (sm: Skymap, className: string, attrName: string, data: GeoJsonData) {
  sm.container
    .selectAll(sm.parentElement + ' ' + className)
    .data(data.features)
    .enter()
    .append('path')
    .attr('class', attrName)
}


export function clearPlanetsDrawing (sm: Skymap) {
  sm.container.selectAll(sm.parentElement + ' .planet').remove()
}
