<template>
  <!--  <div id="onekiloparsec-skymaps-js" style="width: 100%; height: 100%;"></div>-->
  <div id="onekiloparsec-skymaps-js" style="height: calc(100% - 10rem); width: 100%;"></div>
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
  import { onMounted, ref, watch } from 'vue'
  import { lines } from './lines'
  import { useSkymaps } from './skymaps'
  import { defaultConfig } from './skymaps/config'

  const config = ref(defaultConfig)
  const skymaps = useSkymaps()
  const slide = ref(0)

  onMounted(async () => {
    await skymaps.start()
    setCenterHD5980()
  })


  // function applyConfig ($event) {
  //   skymaps = $event
  //   skymaps.setDate(new Date())
  // }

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
</style>
