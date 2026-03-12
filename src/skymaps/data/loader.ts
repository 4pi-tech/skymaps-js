import axios from 'axios'
import { DataLoader, GeoJsonData } from '../types'
import { decompressSync, strFromU8 } from 'fflate'
import { createStore, get, set } from 'idb-keyval'

const dbKey = 'skymaps-js-db'
const storeKey = 'skymaps-js-data'

const customStore = createStore(dbKey, storeKey)

const makeDataLoader = function (baseURL: string): DataLoader {
  const loader: DataLoader = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: baseURL,
    fetchData: () => null
  }
  
  loader.fetchData = async function (filename: string): Promise<GeoJsonData | undefined | null> {
    let data = null
    if (filename in Object.keys(loader.data)) {
      // @ts-ignore
      data = loader.data[filename]
    }
    if (!data) {
      data = await get(filename, customStore)
    }
    if (!data) {
      const compressedResponse = await axios.get(baseURL + filename + '.json.gz', { responseType: 'arraybuffer' })
      if (compressedResponse.status < 200 || compressedResponse.status >= 300) {
        return null
      }
      const compressed = new Uint8Array(compressedResponse.data)
      data = JSON.parse(strFromU8(decompressSync(compressed)))
      await set(filename, data, customStore)
    }
    // @ts-ignore
    loader.data[filename] = data
    return data
  }
  
  return loader
}

export { makeDataLoader }
