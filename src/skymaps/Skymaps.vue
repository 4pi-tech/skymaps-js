<template>
  <div style="position: relative;">
    <div id="onekiloparsec-skymaps-js" style="width: 100%; height: 100%;"></div>
    <div v-if="showCardinals" class="cardinal horizontal" style="top: -1px;">N</div>
    <div v-if="showCardinals" class="cardinal horizontal" style="bottom: -1px; margin-top: auto;">S</div>
    <div v-if="showCardinals" class="cardinal vertical" style="left: -1px;">E</div>
    <div v-if="showCardinals" class="cardinal vertical" style="right: -1px;">W</div>
  </div>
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
  withDefaults(defineProps<{ showCardinals?: boolean }>(), { showCardinals: true })

  skymaps.updateConfig = async function (partialConfig: any) {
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

  skymaps.updateSizes = function () {
    resizeCanvas(skymaps)
    rescaleGeo(skymaps)
  }

  skymaps.redraw = function () {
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

  skymaps.zoomBy = function (factor: number) {
    if (!factor || factor === 1) {
      return
    }
    zoomToScale(skymaps, skymaps.mapGeoProjection.scale() * factor)
  }

  skymaps.zoomTo = function (scale: number, animate: boolean = false) {
    zoomToScale(skymaps, scale, animate)
  }

  skymaps.setDate = function (date: Date, animate: boolean = false) {
    skymaps.date = date
    if (skymaps.config.follow === 'zenith') {
      skymaps.config.center = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
      rotate(skymaps)
    } else {
      skymaps.redraw()
    }
  }

  skymaps.setLocation = function (location: GeographicLocation, date?: Date, animate: boolean = false) {
    skymaps.location = location || { latitude: 0, longitude: 0 }
    skymaps.date = date || skymaps.date
    if (skymaps.config.follow === 'zenith') {
      skymaps.config.center = getZenith(skymaps.date, skymaps.location, skymaps.config.transform)
      rotate(skymaps)
    } else {
      skymaps.redraw()
    }
  }

  skymaps.centerCoordinates = function (equCoords: EquatorialCoordinates, animate: boolean = false) {
    skymaps.config.center = getDirectionForEquatorialCoordinates(equCoords, skymaps.config.transform)
    rotate(skymaps)
  }

  skymaps.addCustomPoints = function (points: CustomPoint[]) {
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

  skymaps.clearCustomPoints = function () {
    skymaps.customData.points.features = []
  }

  skymaps.addCustomLines = function (lines: CustomLine[]) {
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

  skymaps.clearCustomLines = function () {
    skymaps.customData.lines.features = []
  }

  skymaps.clearAllCustomData = function () {
    skymaps.customData = EMPTY_CUSTOM_DATA
  }

  onMounted(async () => {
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
    skymaps.redraw()
    skymaps.ready = true
    emit('ready', skymaps)
  })
</script>

<style scoped>
  .cardinal {
    position: absolute;
    background-color: rgba(249, 249, 249, 0.3);
    font-size: small;
    padding: 0.1rem;
    width: 100%;
    color: rgba(255, 255, 255, 0.8);
    font-weight: bold;
    text-shadow: 1px 1px 1px rgb(0, 0, 0);
  }

  .horizontal {
    height: 1rem;
    line-height: 1rem;
    text-align: center;
  }

  .vertical {
    width: 1rem;
    text-align: center;
    top: 50%;
    transform: translateY(-50%);
  }
</style>
