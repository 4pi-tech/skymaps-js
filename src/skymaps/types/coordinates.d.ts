import { Degree, EquatorialCoordinates } from 'aa-js'

export interface GeographicLocation {
  latitude: Degree
  longitude: Degree
}

export interface CustomPoint {
  name: string
  coordinates: EquatorialCoordinates,
  size: number
  options: object
}

export interface CustomLine {
  name: string
  labels: { text: string, coordinates: EquatorialCoordinates }[]
  coordinatesList: EquatorialCoordinates[],
  options: object
}
