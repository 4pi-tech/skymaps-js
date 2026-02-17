<template>
  <div class="demo-layout">
    <div id="onekiloparsec-skymaps-js" class="skymap-view"></div>
    <div class="controls-panel">
      <div class="control-row">
        <label class="theme-label" for="theme-select">Theme</label>
        <select
          id="theme-select"
          v-model="selectedTheme"
          class="theme-select"
          @change="applySelectedTheme"
        >
          <option v-for="option in themeOptions" :key="option.key" :value="option.key">
            {{ option.label }}
          </option>
        </select>
        <span class="theme-description">{{ selectedThemeInfo.description }}</span>
      </div>
      <div class="control-row">
        <button @click="setCenterHD5980">set center now HD 5980 la silla</button>
        <input type="range" id="slide" name="slide" min="-2" max="2" v-model="slide" step="0.00001" />
      </div>
      <div class="control-row">
        <button @click="setLocation0">set loc [0,0]</button>
        <button @click="setLocation1">set loc here</button>
        <button @click="setLocation2">set loc [-45,0]</button>
        <button @click="setLocation3">set loc [45,-70]</button>
      </div>
      <div class="control-row">
        <button @click="setDayMinus">-1d</button>
        <button @click="setNow">set now</button>
        <button @click="setDayPlus">+1d</button>
        <button @click="setZoomMinus">-1z</button>
        <button @click="setZoom">set 2000</button>
        <button @click="setZoomPlus">+1z</button>
      </div>
      <div class="control-row">
        <button @click="addPoint">addPoint</button>
        <button @click="clearPoints">clearPoints</button>
        <button @click="addLine">addLine</button>
        <button @click="addCometLines">addCometLines</button>
        <button @click="clearLines">clearLines</button>
      </div>
      <div class="control-row">
        <button @click="setProjectionAiry">setProjectionAiry</button>
        <button @click="setProjectionAitoff">setProjectionAitoff</button>
      </div>
      <div class="control-row">
        <button @click="randomizePlanets">randomizePlanets</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, watch } from 'vue'
  import { lines } from './lines'
  import { skymapThemes, useSkymaps } from './skymaps'
  import type { SkymapThemeName } from './skymaps'

  const skymaps = useSkymaps()
  const slide = ref(0)
  const isMapReady = ref(false)
  const selectedTheme = ref<SkymapThemeName>('findingChart')
  const themeOptions = skymapThemes
  const selectedThemeInfo = computed(() => {
    return themeOptions.find((theme) => theme.key === selectedTheme.value) || themeOptions[0]
  })

  onMounted(async () => {
    await skymaps.start()
    isMapReady.value = true
    await applySelectedTheme()
    setCenterHD5980()
  })

  async function applySelectedTheme () {
    if (!isMapReady.value) {
      return
    }
    await skymaps.setTheme(selectedTheme.value)
  }

  function setCenterHD5980 () {
    const HD5980 = { rightAscension: 0.92822, declination: -72.3083 }
    skymaps.centerCoordinates(HD5980)
    skymaps.addCustomPoints([{ name: 'HD 5980', coordinates: HD5980 }])
    skymaps.zoomTo(2000)
  }

  watch(slide, () => {
    skymaps.setDate(new Date(skymaps.date.getTime() + slide.value * 86400 * 1000))
  })

  function setLocation0 () {
    skymaps.setLocation({ latitude: 0, longitude: 0 }, new Date())
  }

  function setLocation1 () {
    skymaps.setLocation({ latitude: 45.1822, longitude: 5.7269 }, new Date())
  }

  function setLocation2 () {
    skymaps.setLocation({ latitude: -45.1822, longitude: 5.7269 }, new Date())
  }

  function setLocation3 () {
    skymaps.setLocation({ latitude: 45.1822, longitude: -70.2334 }, new Date())
  }

  function setDayMinus () {
    skymaps.setDate(new Date(skymaps.date.getTime() - 86400 * 1000))
  }

  function setNow () {
    skymaps.setDate(new Date())
  }

  function setDayPlus () {
    skymaps.setDate(new Date(skymaps.date.getTime() + 86400 * 1000))
  }

  function setZoomMinus () {
    skymaps.zoomBy(0.8)
  }

  function setZoom () {
    skymaps.zoomTo(2000)
  }

  function setZoomPlus () {
    skymaps.zoomBy(1.2)
  }

  function addPoint () {
    const coordinates = { rightAscension: Math.random() * 24, declination: (Math.random() - 0.5) * 60 }
    skymaps.addCustomPoints([{ name: 'point', coordinates }])
    skymaps.redraw()
  }

  function clearPoints () {
    skymaps.clearCustomPoints()
    skymaps.redraw()
  }

  function clearLines () {
    skymaps.clearCustomLines()
    skymaps.redraw()
  }

  function addLine () {
    const coordinates = { rightAscension: Math.random() * 24, declination: (Math.random() - 0.5) * 60 }
    skymaps.addCustomLines([
      {
        name: 'line0',
        labels: [{ text: 'line0', coordinates: coordinates }],
        coordinatesList: [
          { rightAscension: coordinates.rightAscension + 5, declination: coordinates.declination },
          { rightAscension: coordinates.rightAscension + 5, declination: coordinates.declination + 5 },
          { rightAscension: coordinates.rightAscension + -10, declination: coordinates.declination + 20 }
        ]
      }
    ])
    skymaps.redraw()
  }

  function addCometLines () {
    skymaps.addCustomLines(lines)
    skymaps.redraw()
  }

  const planetKeys = ['sol', 'mer', 'ven', 'ter', 'lun', 'mar', 'jup', 'sat', 'ura', 'nep', 'cer', 'plu']

  async function randomizePlanets () {
    await skymaps.updateConfig({
      planets: {
        which: planetKeys.filter(k => k === 'ter' || Math.random() > 0.4)
      }
    })
    skymaps.redraw()
  }

  async function setProjectionAiry () {
    await skymaps.updateConfig({ projection: 'airy' })
    skymaps.redraw()
  }

  async function setProjectionAitoff () {
    await skymaps.updateConfig({ projection: 'aitoff' })
    skymaps.redraw()
  }
</script>

<style>
  @import './style.css';
  @import "./skymaps/skymaps.css";

  .demo-layout {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  .skymap-view {
    flex: 1 1 auto;
    min-height: 320px;
    width: 100%;
  }

  .controls-panel {
    flex: 0 0 auto;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 0.6rem 0.75rem;
    background: #eef2f7;
    border-top: 1px solid #c7d0dc;
    color: #253346;
    font: 13px/1.35 'Avenir Next', 'Segoe UI', sans-serif;
  }

  .control-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .theme-label {
    font-weight: 600;
  }

  .theme-select {
    min-width: 180px;
    border: 1px solid #9ca8b8;
    border-radius: 4px;
    padding: 0.16rem 0.32rem;
    color: #1f2a38;
    background: #ffffff;
  }

  .theme-description {
    color: #5a6b7f;
    max-width: 560px;
  }

  .controls-panel button {
    border: 1px solid #a8b3c2;
    border-radius: 4px;
    padding: 0.16rem 0.44rem;
    background: #ffffff;
    color: #223041;
    cursor: pointer;
  }

  .controls-panel button:hover {
    background: #f5f8fc;
  }

  .controls-panel input[type='range'] {
    flex: 1 1 200px;
    max-width: 480px;
    min-width: 140px;
  }

  @media (max-width: 860px) {
    .controls-panel {
      padding: 0.55rem 0.55rem 0.7rem;
      font-size: 12px;
    }

    .theme-description {
      width: 100%;
      max-width: none;
    }
  }
</style>
