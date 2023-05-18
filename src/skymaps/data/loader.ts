import axios from 'axios'
import { DataLoader, GeoJsonData } from '../types'

const makeDataLoader = function (baseURL: string): DataLoader {
  const loader: DataLoader = {
    baseURL: baseURL,
    data: {
      // Needed for planets. (?)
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
    return loader.data[filename]
  }

  loader.hasData = function (filename: string) {
    return !!loader.data[filename]
  }

  return loader
}

export { makeDataLoader }
