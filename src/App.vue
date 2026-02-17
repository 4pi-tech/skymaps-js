<template>
  <div class="demo-layout">
    <div id="onekiloparsec-skymaps-js" class="skymap-view"></div>
    <div class="controls-panel">
      <div class="panel-header">
        <img :src="cometIconUrl" alt="Comet icon" class="panel-comet-icon" />
        <div class="panel-header-copy">
          <div class="panel-title">Comet Trajectory Demo</div>
          <div class="panel-subtitle">Theme-aware custom labels and trajectory styling</div>
        </div>
      </div>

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
        <button @click="setCenterHD5980">focus HD 5980</button>
        <button @click="toggleCometLines">{{ cometLinesVisible ? 'hide comet track' : 'show comet track' }}</button>
        <button @click="refreshCometLines">refresh comet labels</button>
        <span class="comet-state">{{ cometLinesVisible ? 'Comet trajectory visible' : 'Comet trajectory hidden' }}</span>
      </div>

      <div class="control-row">
        <button @click="setDayMinus">-1d</button>
        <button @click="setNow">now</button>
        <button @click="setDayPlus">+1d</button>
        <input type="range" id="slide" name="slide" min="-2" max="2" v-model="slide" step="0.00001" />
      </div>

      <div class="control-row">
        <button @click="setZoomMinus">zoom -</button>
        <button @click="setZoomPlus">zoom +</button>
        <button @click="setProjectionAiry">projection airy</button>
        <button @click="setProjectionAitoff">projection aitoff</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, watch } from 'vue'
  import cometIconUrl from './assets/icons/icon-comet.svg'
  import { lines } from './lines'
  import { skymapThemes, useSkymaps } from './skymaps'
  import type { CustomLine, SkymapThemeName } from './skymaps'

  const skymaps = useSkymaps()
  const slide = ref(0)
  const isMapReady = ref(false)
  const cometLinesVisible = ref(false)
  const selectedTheme = ref<SkymapThemeName>('findingChart')
  const themeOptions = skymapThemes
  const selectedThemeInfo = computed(() => {
    return themeOptions.find((theme) => theme.key === selectedTheme.value) || themeOptions[0]
  })

  const oneHourMs = 3600 * 1000
  const oneDayMs = 24 * oneHourMs
  const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit' })

  onMounted(async () => {
    await skymaps.start()
    isMapReady.value = true
    await applySelectedTheme()
    setCenterHD5980()
    refreshCometLines()
  })

  async function applySelectedTheme () {
    if (!isMapReady.value) {
      return
    }
    await skymaps.setTheme(selectedTheme.value)
    await skymaps.updateConfig({
      customLines: {
        icon: { show: true, src: cometIconUrl, size: 13, gap: 6, opacity: 0.95 },
        labelHeight: 18,
        labelPaddingX: 8,
        labelShiftY: 11
      }
    })
    if (cometLinesVisible.value) {
      refreshCometLines()
      return
    }
    skymaps.redraw()
  }

  function parseBaseDate (value: string): Date | null {
    const match = value?.match(/\d{4}-\d{2}-\d{2}/)
    if (!match) {
      return null
    }
    const parsed = new Date(`${match[0]}T00:00:00Z`)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }

  function buildCometTrajectoryLines (): CustomLine[] {
    return lines.map((line) => {
      const points = line.coordinatesList || []
      const lastIndex = Math.max(points.length - 1, 0)
      const labelIndexes = Array.from(new Set([
        0,
        Math.round(lastIndex * 0.35),
        Math.round(lastIndex * 0.7),
        lastIndex
      ]))

      const baseDate = parseBaseDate(line.labels?.[0]?.text || '')
      const labels = labelIndexes.map((index, order) => {
        const point = points[index]
        const when = baseDate ? dateFormatter.format(new Date(baseDate.getTime() + index * oneHourMs)) : `P${order + 1}`
        return {
          text: order === 0 ? `${line.name} · ${when}` : when,
          coordinates: { rightAscension: point.rightAscension, declination: point.declination }
        }
      })

      const stroke = String(skymaps.config.customLines.style.strokeStyle || '#7ac8ff')
      return {
        name: line.name,
        labels,
        coordinatesList: points,
        options: {
          lineWidth: Math.max(2.3, Number(skymaps.config.customLines.style.lineWidth || 2) * 1.3),
          lineCap: 'round',
          lineJoin: 'round',
          dash: [2, 3],
          shadowBlur: 8,
          shadowColor: stroke,
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      }
    })
  }

  function refreshCometLines () {
    skymaps.clearCustomLines()
    skymaps.addCustomLines(buildCometTrajectoryLines())
    cometLinesVisible.value = true
    skymaps.redraw()
  }

  function toggleCometLines () {
    if (cometLinesVisible.value) {
      skymaps.clearCustomLines()
      cometLinesVisible.value = false
      skymaps.redraw()
      return
    }
    refreshCometLines()
  }

  function setCenterHD5980 () {
    const HD5980 = { rightAscension: 0.92822, declination: -72.3083 }
    skymaps.centerCoordinates(HD5980)
    skymaps.clearCustomPoints()
    skymaps.addCustomPoints([{ name: 'HD 5980', coordinates: HD5980 }])
    skymaps.zoomTo(2000)
  }

  watch(slide, (next, previous) => {
    skymaps.setDate(new Date(skymaps.date.getTime() + (next - previous) * oneDayMs))
  })

  function setDayMinus () {
    skymaps.setDate(new Date(skymaps.date.getTime() - oneDayMs))
  }

  function setNow () {
    skymaps.setDate(new Date())
  }

  function setDayPlus () {
    skymaps.setDate(new Date(skymaps.date.getTime() + oneDayMs))
  }

  function setZoomMinus () {
    skymaps.zoomBy(0.85)
  }

  function setZoomPlus () {
    skymaps.zoomBy(1.18)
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
  @import './skymaps/skymaps.css';

  .demo-layout {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  .skymap-view {
    flex: 1 1 auto;
    min-height: 360px;
    width: 100%;
  }

  .controls-panel {
    flex: 0 0 auto;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.75rem 0.85rem;
    background: linear-gradient(180deg, #f3f7fc 0%, #e8eef6 100%);
    border-top: 1px solid #c7d0dc;
    color: #253346;
    font: 13px/1.35 'Avenir Next', 'Segoe UI', sans-serif;
  }

  .panel-header {
    display: flex;
    align-items: center;
    gap: 0.62rem;
  }

  .panel-comet-icon {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1px solid #b2c4da;
    background: #f5faff;
    padding: 0.18rem;
  }

  .panel-title {
    font-weight: 700;
    color: #1f2e44;
  }

  .panel-subtitle {
    color: #5b6f88;
    font-size: 12px;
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
    max-width: 520px;
  }

  .comet-state {
    color: #5d6f86;
    font-size: 12px;
  }

  .controls-panel button {
    border: 1px solid #a8b3c2;
    border-radius: 4px;
    padding: 0.16rem 0.48rem;
    background: #ffffff;
    color: #223041;
    cursor: pointer;
  }

  .controls-panel button:hover {
    background: #f8fbff;
  }

  .controls-panel input[type='range'] {
    flex: 1 1 220px;
    max-width: 460px;
    min-width: 160px;
  }

  @media (max-width: 860px) {
    .controls-panel {
      padding: 0.62rem 0.58rem 0.72rem;
      font-size: 12px;
    }

    .panel-subtitle {
      font-size: 11px;
    }

    .theme-description {
      width: 100%;
      max-width: none;
    }
  }
</style>
