export type Degree = number

export interface EquatorialCoordinates {
  ra: Degree
  dec: Degree
  [key: string]: any
}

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
