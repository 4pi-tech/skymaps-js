import { GeographicLocation } from './types';
export declare function expRound(x: number, dg: number): number;
export declare function getAngles(coords: number[]): number[];
export declare function interpolateAngle(a1: number, a2: number): any;
export declare function getZenith(date: Date, location: GeographicLocation, transform: string): any;
export declare function getNadir(zenith: [number, number]): number[];
//# sourceMappingURL=utils.d.ts.map