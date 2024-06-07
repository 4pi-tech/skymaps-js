import axios from 'axios'
import { DataLoader, GeoJsonData } from '../types'
import { decompressSync, strFromU8 } from 'fflate'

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
      const compressedResponse = await axios.get(baseURL + filename + '.json.gz', { responseType: 'arraybuffer' })
      if (compressedResponse.status < 200 && compressedResponse.status > 300) {
        return null
      }
      const compressed = new Uint8Array(compressedResponse.data)
      loader.data[filename] = JSON.parse(strFromU8(decompressSync(compressed)))
    }
    return loader.data[filename]
  }
  
  loader.hasData = function (filename: string) {
    return !!loader.data[filename]
  }
  
  return loader
}

export { makeDataLoader }
