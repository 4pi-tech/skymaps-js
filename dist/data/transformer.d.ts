import Decimal from 'decimal.js';
import { HorizontalCoordinates, HorizontalCoordinatesNum } from 'aa-js';
import { GeographicLocation, GeoJsonData } from '../types';
import { EquatorialCoordinates } from 'aa-js/dist/types';
export declare const EULER_ANGLES: {
    [key: string]: Decimal[];
};
export declare const POLES_COORDS: {
    [key: string]: Decimal[];
};
export declare function transform(coords: (Decimal | number)[], euler: (Decimal | number)[]): number[];
export declare function transformCoordinates(type: string, coordinates: (Decimal | number)[] | (Decimal | number)[][] | (Decimal | number)[][][] | (Decimal | number)[][][][], transformerKey: string): any;
export declare function transformData(transform: string, data: GeoJsonData): any;
export declare const getEquatorialShiftedDegreesFromEquatorial: (equ: EquatorialCoordinates) => number[];
export declare const getEquatorialShiftedDegreesFromHorizontal: (dt: Date, hor: HorizontalCoordinates | HorizontalCoordinatesNum, loc: GeographicLocation) => number[];
//# sourceMappingURL=transformer.d.ts.map