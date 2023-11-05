import { Degree, EquatorialCoordinates } from 'aa-js/dist/types'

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
  nameCoordinates: EquatorialCoordinates,
  coordinatesList: EquatorialCoordinates[],
  options: object
}
