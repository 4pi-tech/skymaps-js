import { Degree, EquatorialCoordinates, HorizontalCoordinates, Radian } from 'aa-js';
import { GeographicLocation, GeoJsonData } from '../types/index.js';
export declare const EULER_ANGLES: {
    [key: string]: Radian[];
};
export declare const POLES_COORDS: {
    [key: string]: Degree[];
};
export declare function transform(coords: Radian[], euler: Radian[]): Radian[];
export declare function transformCoordinates(type: string, coordinates: Degree[] | Degree[][] | Degree[][][] | Degree[][][][], transformerKey: string): any;
export declare function transformData(transform: string, data: GeoJsonData): any;
export declare const getEquatorialShiftedDegreesFromEquatorial: (equ: EquatorialCoordinates) => number[];
export declare const getEquatorialShiftedDegreesFromHorizontal: (dt: Date, hor: HorizontalCoordinates, loc: GeographicLocation) => number[];
//# sourceMappingURL=transformer.d.ts.map