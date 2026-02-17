import { GeographicLocation } from './types/index.js';
import { EquatorialCoordinates, HorizontalCoordinates } from 'aa-js';
export declare function expRound(x: number, dg: number): number;
export declare function getAngles(coords: number[]): number[];
export declare function interpolateAngle(a1: number, a2: number): (t: number) => number;
export declare function getDirectionForEquatorialCoordinates(equatorialCoordinates: EquatorialCoordinates, transform: string): any;
export declare function getDirectionForHorizontalCoordinates(horizontalCoordinates: HorizontalCoordinates, date: Date, location: GeographicLocation, transform: string): any;
export declare function getZenith(date: Date, location: GeographicLocation, transform: string): any;
export declare function getNadir(zenith: [number, number]): number[];
//# sourceMappingURL=utils.d.ts.map