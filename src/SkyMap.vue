<template>
  <div id="skymaps0" style="width: 100%; height: 100%;"></div>
  <div>
    <!--    <input type="checkbox" v-model="config.background.ou"-->
  </div>
  <div>
    <button @click="setCenterHD5980">set center now HD 5980 la silla</button>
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
  import { onMounted, ref } from 'vue'
  import { defaultConfig, makeSkymap } from './skymaps'
  import { coordinates, juliandays } from 'aa-js'

  const config = ref(defaultConfig)

  const newSkymap0 = makeSkymap({
    ...config,
    projection: 'airy',
    container: 'skymaps0',
    dataurl: 'https://statics.arcsecond.io/data/skymaps/'
  })

  onMounted(() => {
    newSkymap0.start()
  })

  function setCenterHD5980 () {
    const date = new Date()
    const loc = { latitude: -29.45, longitude: -72.39 }
    const HD5980 = { rightAscension: 0.92822, declination: -72.3083 }
    const hcor = coordinates.transformEquatorialToHorizontal(juliandays.getJulianDay(date), HD5980, loc)
    newSkymap0.setCenter(hcor, loc, date)
  }

  function setLocation0 () {
    newSkymap0.setLocation({ latitude: 0, longitude: 0 }, new Date())
  }

  function setLocation1 () {
    newSkymap0.setLocation({ latitude: 45.1822, longitude: 5.7269 }, new Date())
  }

  function setLocation2 () {
    newSkymap0.setLocation({ latitude: -45.1822, longitude: 5.7269 }, new Date())
  }

  function setLocation3 () {
    newSkymap0.setLocation({ latitude: 45.1822, longitude: -70.2334 }, new Date())
  }

  function setDayMinus () {
    newSkymap0.setDate(new Date(newSkymap0.date.getTime() - 86400 * 1000))
  }

  function setNow () {
    newSkymap0.setDate(new Date())
  }

  function setDayPlus () {
    newSkymap0.setDate(new Date(newSkymap0.date.getTime() + 86400 * 1000))
  }

  function setZoomMinus () {
    newSkymap0.zoomBy(0.8)
  }

  function setZoom () {
    newSkymap0.zoomTo(2000)
  }

  function setZoomPlus () {
    newSkymap0.zoomBy(1.2)
  }

  function addPoint () {
    const coordinates = { rightAscension: Math.random() * 24, declination: (Math.random() - 0.5) * 60 }
    newSkymap0.addCustomPoints([{ name: 'point', coordinates }])
    newSkymap0.redraw()
  }

  function clearPoints () {
    newSkymap0.clearCustomPoints()
    newSkymap0.redraw()
  }

  function clearLines () {
    newSkymap0.clearCustomLines()
    newSkymap0.redraw()
  }

  function addLine () {
    const coordinates = { rightAscension: Math.random() * 24, declination: (Math.random() - 0.5) * 60 }
    newSkymap0.addCustomLines([
      {
        name: 'line0',
        nameCoordinates: coordinates,
        coordinatesList: [
          { rightAscension: coordinates.rightAscension + 5, declination: coordinates.declination },
          { rightAscension: coordinates.rightAscension + 5, declination: coordinates.declination + 5 },
          { rightAscension: coordinates.rightAscension + -10, declination: coordinates.declination + 20 }
        ]
      }
    ])
    newSkymap0.redraw()
  }

  const planetKeys = ['sol', 'mer', 'ven', 'ter', 'lun', 'mar', 'jup', 'sat', 'ura', 'nep', 'cer', 'plu']

  async function randomizePlanets () {
    await newSkymap0.updateConfig({
      planets: {
        which: planetKeys.filter(k => k === 'ter' || Math.random() > 0.4)
      }
    })
    newSkymap0.redraw()
  }

  async function setProjectionAiry () {
    await newSkymap0.updateConfig({ projection: 'airy' })
    newSkymap0.redraw()
  }

  async function setProjectionAitoff () {
    await newSkymap0.updateConfig({ projection: 'aitoff' })
    newSkymap0.redraw()
  }
</script>

<style>
  @import './style.css';
  @import "./skymaps/skymaps.css";
</style>
