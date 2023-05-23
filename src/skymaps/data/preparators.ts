import { Config, Constellations, Feature, FeatureConstellationsProperties, GeoJsonData } from '../types'
// @ts-ignore
import { Kepler } from '../kepler'

function prepareMWBackground (data: any): any {
  // geoJson object to darken the mw-outside, prevent greying of whole map in some orientations
  var res = {
    'type': 'FeatureCollection', 'features': [{
      'type': 'Feature',
      'geometry': { 'type': 'MultiPolygon', 'coordinates': [] }
    }]
  }

  // reverse the polygons, inside -> outside
  var l1 = data.features[0].geometry.coordinates[0]
  // @ts-ignore
  res.features[0].geometry.coordinates[0] = []
  for (var i = 0; i < l1.length; i++) {
    // @ts-ignore
    res.features[0].geometry.coordinates[0][i] = l1[i].slice().reverse()
  }

  return res
}


function prepareConstellationList (features: Feature[]): Constellations {
  var res: Constellations = {}

  for (var i = 0; i < features.length; i++) {
    const props = features[i].properties as FeatureConstellationsProperties
    // @ts-ignore
    res[features[i].id] = {
      center: props.display.slice(0, 2),
      scale: props.display[2]
    }
  }
  return res
}

function preparePlanetKeplerData (planetsData: GeoJsonData, config: Config) {
  const data = []
  let origin = null

  for (let key in planetsData) {
    if (!Object.keys(planetsData).includes(key)) {
      continue
    }
    if (config.planets.which.indexOf(key) === -1) {
      continue
    }
    const keplerData = Kepler().id(key)
    // if (has(planetsData[key], 'parent')) dat.parentBody(planetsData[key].parent)
    // @ts-ignore
    keplerData.elements(planetsData[key].elements[0]).params(planetsData[key])
    if (key !== 'ter') {
      data.push(keplerData)
    } else {
      origin = keplerData
    }
  }

  return { data, origin }
}


export { prepareMWBackground, prepareConstellationList, preparePlanetKeplerData }
