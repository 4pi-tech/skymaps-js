import { EquatorialCoordinates, HorizontalCoordinates } from 'aa-js';
import { Config, GeographicLocation } from '../types';
export declare const EULER_ANGLES: {
    [key: string]: number[];
};
export declare const POLES_COORDS: {
    [key: string]: number[];
};
export declare function transform(coords: number[], euler: number[]): number[];
export declare function transformCoordinates(type: string, coordinates: number[] | number[][] | number[][][] | number[][][][], transformerKey: string): any;
export declare const getEquatorialShiftedDegreesFromEquatorial: (equ: EquatorialCoordinates) => number[];
export declare const getEquatorialShiftedDegreesFromHorizontal: (dt: Date, hor: HorizontalCoordinates, loc: GeographicLocation) => number[];
export declare function getGridValues(type: string, loc: any, config: Config): {
    type: string;
    id: number;
    properties: {};
    geometry: {
        type: string;
    };
}[];
//# sourceMappingURL=transformer.d.ts.map