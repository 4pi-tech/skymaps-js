import { EquatorialCoordinates, HorizontalCoordinates } from 'aa-js';
import { GeographicLocation, GeoJsonData } from '../types';
export declare const EULER_ANGLES: {
    [key: string]: number[];
};
export declare const POLES_COORDS: {
    [key: string]: number[];
};
export declare function transform(coords: number[], euler: number[]): number[];
export declare function transformCoordinates(type: string, coordinates: number[] | number[][] | number[][][] | number[][][][], transformerKey: string): any;
export declare function transformData(transform: string, data: GeoJsonData): any;
export declare const getEquatorialShiftedDegreesFromEquatorial: (equ: EquatorialCoordinates) => number[];
export declare const getEquatorialShiftedDegreesFromHorizontal: (dt: Date, hor: HorizontalCoordinates, loc: GeographicLocation) => number[];
//# sourceMappingURL=transformer.d.ts.map