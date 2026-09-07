export type Degree = number

export interface EquatorialCoordinates {
  rightAscension: Degree
  declination: Degree
  epoch?: Degree
}

export interface GeographicLocation {
  latitude: Degree
  longitude: Degree
}

export interface CustomPoint {
  name: string
  coordinates: EquatorialCoordinates,
  /** Marker radius in px; 6 when omitted. */
  size?: number
  /** Canvas context properties for the marker; a strokeStyle/fillStyle here also colours the label capsule. */
  options?: object
}

export interface CustomLine {
  name: string
  labels: { text: string, coordinates: EquatorialCoordinates }[]
  coordinatesList: EquatorialCoordinates[],
  options: object
}
