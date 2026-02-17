export interface Projection {
  n: string
  arg: null | number
  scale: number
  ratio?: number
  clip?: boolean
}

export interface ProjectionMap {
  [name: string]: Projection
}

