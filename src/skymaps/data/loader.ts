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
    if (filename in loader.data) {
      // @ts-ignore
      data = loader.data[filename]
    }
    if (!data) {
      data = await get(filename, customStore)
    }
    if (!data) {
      // Public catalog data on the CDN. Use a plain `fetch` rather than the host app's
      // axios — that shared instance may carry `withCredentials` and an `Authorization`
      // default header, turning this into a credentialed CORS preflight that the CDN's
      // wildcard `Access-Control-Allow-Origin: *` rejects. A bare GET stays a simple,
      // uncredentialed request that the wildcard CORS policy allows.
      const response = await fetch(baseURL + filename + '.json.gz')
      if (!response.ok) {
        return null
      }
      const compressed = new Uint8Array(await response.arrayBuffer())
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
