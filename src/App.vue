<template>
  <Skymaps style="height: calc(100% - 10rem); width: 100%;" @ready="applyConfig" />
<!--  <div style="height: calc(100% - 10rem); width: 100%;"></div>-->
  <div style="display: flex; width: 100%;">
    <button @click="setCenterHD5980">set center now HD 5980 la silla</button>
    <div style="flex-grow: 1">
      <input type="range" id="slide" name="slide" min="-2" max="2" v-model="slide" step="0.00001" style="width: 40%;" />
    </div>

  </div>
  <div>
    <button @click="setLocation0">set loc [0,0]</button>
    <button @click="setLocation1">set loc here</button>
    <button @click="setLocation2">set loc [-45,0]</button>
    <button @click="setLocation3">set loc [45,-70]</button>
  </div>
  <div>
    <button @click="setDayMinus">-1d</button>
    <button @click="setNow">set now</button>
    <button @click="setDayPlus">+1d</button>
    &nbsp;&nbsp;
    <button @click="setZoomMinus">-1z</button>
    <button @click="setZoom">set 2000</button>
    <button @click="setZoomPlus">+1z</button>
  </div>
  <div>
    <button @click="addPoint">addPoint</button>
    <button @click="clearPoints">clearPoints</button>
    &nbsp;&nbsp;
    <button @click="addLine">addLine</button>
    <button @click="addCometLines">addCometLines</button>
    <button @click="clearLines">clearLines</button>
  </div>
  <div>
    <button @click="setProjectionAiry">setProjectionAiry</button>
    <button @click="setProjectionAitoff">setProjectionAitoff</button>
  </div>
  <div>
    <button @click="randomizePlanets">randomizePlanets</button>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from 'vue'
  import { lines } from './lines'
  import Skymaps from './skymaps/Skymaps.vue'
  import { defaultConfig } from './skymaps/config'

  const config = ref(defaultConfig)
  const skymaps = ref<Skymaps | null>(null)
  const slide = ref(0)

  function applyConfig ($event) {
    skymaps.value = $event
    skymaps.value.setDate(new Date())
  }

  function setCenterHD5980 () {
    const HD5980 = { rightAscension: 0.92822, declination: -72.3083 }
    skymaps.value.centerCoordinates(HD5980)
    skymaps.value.addCustomPoints([{ name: 'HD 5980', coordinates: HD5980 }])
    skymaps.value.zoomTo(2000)
  }

  watch(slide, () => {
    skymaps.value.setDate(new Date(skymaps.value.date.getTime() + slide.value * 86400 * 1000))
  })

  function setLocation0 () {
    skymaps.value.setLocation({ latitude: 0, longitude: 0 }, new Date())
  }

  function setLocation1 () {
    skymaps.value.setLocation({ latitude: 45.1822, longitude: 5.7269 }, new Date())
  }

  function setLocation2 () {
    skymaps.value.setLocation({ latitude: -45.1822, longitude: 5.7269 }, new Date())
  }

  function setLocation3 () {
    skymaps.value.setLocation({ latitude: 45.1822, longitude: -70.2334 }, new Date())
  }

  function setDayMinus () {
    skymaps.value.setDate(new Date(skymaps.value.date.getTime() - 86400 * 1000))
  }

  function setNow () {
    skymaps.value.setDate(new Date())
  }

  function setDayPlus () {
    skymaps.value.setDate(new Date(skymaps.value.date.getTime() + 86400 * 1000))
  }

  function setZoomMinus () {
    skymaps.value.zoomBy(0.8)
  }

  function setZoom () {
    skymaps.value.zoomTo(2000)
  }

  function setZoomPlus () {
    skymaps.value.zoomBy(1.2)
  }

  function addPoint () {
    const coordinates = { rightAscension: Math.random() * 24, declination: (Math.random() - 0.5) * 60 }
    skymaps.value.addCustomPoints([{ name: 'point', coordinates }])
    skymaps.value.redraw()
  }

  function clearPoints () {
    skymaps.value.clearCustomPoints()
    skymaps.value.redraw()
  }

  function clearLines () {
    skymaps.value.clearCustomLines()
    skymaps.value.redraw()
  }

  function addLine () {
    const coordinates = { rightAscension: Math.random() * 24, declination: (Math.random() - 0.5) * 60 }
    skymaps.value.addCustomLines([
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
    skymaps.value.redraw()
  }

  function addCometLines () {
    skymaps.value.addCustomLines(lines)
    skymaps.value.redraw()
  }

  const planetKeys = ['sol', 'mer', 'ven', 'ter', 'lun', 'mar', 'jup', 'sat', 'ura', 'nep', 'cer', 'plu']

  async function randomizePlanets () {
    await skymaps.value.updateConfig({
      planets: {
        which: planetKeys.filter(k => k === 'ter' || Math.random() > 0.4)
      }
    })
    skymaps.value.redraw()
  }

  async function setProjectionAiry () {
    await skymaps.value.updateConfig({ projection: 'airy' })
    skymaps.value.redraw()
  }

  async function setProjectionAitoff () {
    await skymaps.value.updateConfig({ projection: 'aitoff' })
    skymaps.value.redraw()
  }
</script>

<style>
  @import './style.css';
  @import "./skymaps/skymaps.css";
</style>
