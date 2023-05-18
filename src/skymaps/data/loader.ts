import axios from 'axios'
import { transformCoordinates } from './transformer'
import { DataLoader, Feature, GeoJsonData } from '../types'

const makeDataLoader = function (baseURL: string, transformerKey: string): DataLoader {
  const loader: DataLoader = {
    baseURL: baseURL,
    transformerKey: transformerKey,
    data: {
      origin: null
    },
    hasData: () => null,
    getData: () => null
  }

  loader.getData = async function (filename: string): Promise<GeoJsonData | null> {
    if (!loader.data[filename]) {
      const response = await axios.get(baseURL + filename + '.json')
      if (response.status < 200 && response.status > 300) {
        return null
      }
      loader.data[filename] = response.data
    }

    if (loader.transformerKey !== 'equatorial' && loader.data[filename]?.features) {
      const clone = JSON.parse(JSON.stringify(loader.data[filename]!))
      clone.features.forEach((feature: Feature) => {
        feature.geometry.coordinates = transformCoordinates(feature.geometry.type, feature.geometry.coordinates, loader.transformerKey)
      })
      return clone
    } else {
      return loader.data[filename]
    }
  }

  loader.hasData = function (filename: string) {
    return !!loader.data[filename]
  }

  return loader
}

export { makeDataLoader }
