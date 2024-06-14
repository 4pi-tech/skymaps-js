<template>
  <div id="onekiloparsec-skymaps-js"></div>
</template>

<script setup lang="ts">
  import { EquatorialCoordinates } from 'aa-js'
  // @ts-ignore
  import d3 from './libs/d3'
  import './libs/d3.geo.zoom'
  import './libs/d3.geo.projection'
  import { EMPTY_CUSTOM_DATA } from './constants'
  import { CustomLine, CustomPoint, GeographicLocation } from './types'
  import { getMergedConfig, initCanvasAndContainer, makeInitialSkymaps } from './factory'
  import { getEquatorialShiftedDegreesFromEquatorial, transformCoordinates } from './data'
  import { getDirectionForEquatorialCoordinates, getZenith } from './utils'
  import {
    clearCanvas,
    drawBackground,
    drawConstellationBorders,
    drawConstellationLines,
    drawConstellationNames,
    drawCustomLines,
    drawCustomPoints,
    drawDaylight,
    drawDSOs,
    drawGraticule,
    drawHorizon,
    drawMilkyWay,
    drawOutline,
    drawPlaneLines,
    drawPlanets,
    drawStars,
    prepareBackgroundDrawing,
    prepareDrawing,
    prepareGraticuleDrawing,
    prepareOutlineDrawing,
    refreshDrawParams
  } from './drawing'
  import {
    rescaleGeo,
    resizeCanvas,
    rotate,
    updateInteraction,
    updateProjection,
    updateTransformation,
    zoomToScale
  } from './update'
  import { onMounted } from 'vue'

  const skymaps = makeInitialSkymaps()
  const emit = defineEmits(['starting', 'ready'])

  onMounted(async () => {
    emit('starting')
    initCanvasAndContainer(skymaps)
    updateProjection(skymaps)
    updateTransformation(skymaps)
    updateInteraction(skymaps)
    resizeCanvas(skymaps)
    rescaleGeo(skymaps)
    // Start immediately to draw non-data stuff for better UX
    prepareBackgroundDrawing(skymaps)
    prepareOutlineDrawing(skymaps)
    drawBackground(skymaps)
    drawOutline(skymaps)
    if (skymaps.config.lines.graticule.show) {
      prepareGraticuleDrawing(skymaps)
      drawGraticule(skymaps)
    }
    // Now fetch data and prepare drawing everything
    await prepareDrawing(skymaps)
    skymaps.geoZoom.scale(skymaps.mapGeoProjection.scale())
    skymaps.mapGeoProjection.scale(skymaps.mapGeoProjection.scale())
    redraw()
    skymaps.ready = true
    emit('ready')
  })

  async function updateConfig (partialConfig: any) {
    skymaps.config = getMergedConfig(skymaps.config, partialConfig)
    if ('projection' in partialConfig) {
      updateProjection(skymaps)
    }
    if ('transform' in partialConfig) {
      updateTransformation(skymaps)
    }
    if ('projection' in partialConfig || 'transform' in partialConfig) {
      rescaleGeo(skymaps)
      updateInteraction(skymaps)
      await prepareDrawing(skymaps)
      resizeCanvas(skymaps)
    } else {
      await prepareDrawing(skymaps)
    }
  }

  function updateSizes () {
    resizeCanvas(skymaps)
    rescaleGeo(skymaps)
  }

  function redraw () {
    clearCanvas(skymaps)
    refreshDrawParams(skymaps)

    drawBackground(skymaps)
    if (skymaps.config.mw.show) {
      drawMilkyWay(skymaps)
    }
    if (skymaps.config.lines.graticule.show) {
      drawGraticule(skymaps)
    }
    drawPlaneLines(skymaps)
    if (skymaps.config.constellations.bounds) {
      drawConstellationBorders(skymaps)
    }
    if (skymaps.config.constellations.lines) {
      drawConstellationLines(skymaps)
    }
    if (skymaps.config.constellations.names) {
      drawConstellationNames(skymaps)
    }
    if (skymaps.config.stars.show) {
      drawStars(skymaps)
    }
    if (skymaps.config.dsos.show) {
      drawDSOs(skymaps)
    }
    if (skymaps.config.planets.show) {
      drawPlanets(skymaps)
    }
    drawCustomPoints(skymaps)
    drawCustomLines(skymaps)
    if (skymaps.config.horizon.show) {
      drawHorizon(skymaps)
    }
    if (skymaps.config.daylight.show) {
      drawDaylight(skymaps)
    }
    drawOutline(skymaps)
  }

  skymaps.redraw = redraw

  function zoomBy (factor: number) {
    if (!factor || factor === 1) {
      return
    }
    zoomToScale(skymaps, this.mapGeoProjection.scale() * factor)
  }

  function zoomTo (scale: number, disableAnimation?: boolean) {
    zoomToScale(skymaps, scale, disableAnimation)
  }

  function setDate (date: Date, disableAnimations?: boolean) {
    skymaps.date = date
    if (skymaps.config.follow === 'zenith') {
      const zenith = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
      rotate(skymaps, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      redraw()
    }
  }

  function setLocation (location: GeographicLocation, date?: Date, disableAnimations?: boolean) {
    skymaps.location = location || { latitude: 0, longitude: 0 }
    skymaps.date = date || skymaps.date
    if (skymaps.config.follow === 'zenith') {
      const zenith = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
      rotate(skymaps, { center: zenith, disableAnimations: disableAnimations || false })
    } else {
      redraw()
    }
  }

  function centerCoordinates (equCoords: EquatorialCoordinates, disableAnimations?: boolean) {
    const direction = getDirectionForEquatorialCoordinates(equCoords, skymaps.config.transform)
    rotate(skymaps, { center: direction, disableAnimations: disableAnimations || false })
  }

  function addCustomPoints (points: CustomPoint[]) {
    skymaps.customData.points.features.push(...points.map(p => {
      return {
        type: 'Feature',
        id: p.name,
        properties: {
          name: p.name,
          dim: p.size,
          style: p.options
        },
        geometry: {
          type: 'Point',
          coordinates: transformCoordinates(
            'Point',
            getEquatorialShiftedDegreesFromEquatorial(p.coordinates),
            skymaps.config.transform
          )
        }
      }
    }))
  }

  function clearCustomPoints () {
    skymaps.customData.points.features = []
  }

  function addCustomLines (lines: CustomLine[]) {
    skymaps.customData.lines.features.push(...lines.map(l => {
      return {
        type: 'Feature',
        id: l.name,
        properties: {
          labels: l.labels.map(label => {
            return {
              ...label,
              coordinates: transformCoordinates(
                'Point',
                getEquatorialShiftedDegreesFromEquatorial(label.coordinates),
                skymaps.config.transform
              )
            }
          }),
          style: l.options
        },
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            transformCoordinates(
              'MultiLineString',
              l.coordinatesList.map(getEquatorialShiftedDegreesFromEquatorial),
              skymaps.config.transform
            )
          ]
        }
      }
    }))
  }

  function clearCustomLines () {
    skymaps.customData.lines.features = []
  }

  function clearAllCustomData () {
    skymaps.customData = EMPTY_CUSTOM_DATA
  }

  defineExpose({
    updateConfig,
    updateSizes,
    redraw,
    zoomBy,
    zoomTo,
    setDate,
    setLocation,
    centerCoordinates,
    addCustomPoints,
    clearCustomPoints,
    addCustomLines,
    clearCustomLines,
    clearAllCustomData
  })
</script>
