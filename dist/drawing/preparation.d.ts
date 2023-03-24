import { GeoJsonData, Skymap } from '../types';
export declare function prepareDrawing(sm: Skymap): void;
export declare function prepareBackgroundDrawing(sm: Skymap): void;
export declare function prepareGraticuleDrawing(sm: Skymap): void;
export declare function preparePlaneLinesDrawing(sm: Skymap): void;
export declare function prepareMilkyWayDrawing(sm: Skymap, data: GeoJsonData): void;
export declare function prepareConstellationNamesDrawing(sm: Skymap, data: GeoJsonData): void;
export declare function prepareConstellationBordersDrawing(sm: Skymap, data: GeoJsonData): void;
export declare function prepareConstellationLinesDrawing(sm: Skymap, data: GeoJsonData): void;
export declare function prepareStarsDrawing(sm: Skymap, data: GeoJsonData): void;
export declare function prepareDSOsDrawing(sm: Skymap, data: GeoJsonData): void;
export declare function preparePlanetsDrawing(sm: Skymap, data: any): void;
export declare function prepareCustomDrawing(sm: Skymap, className: string, attrName: string, data: GeoJsonData): void;
export declare function clearPlanetsDrawing(sm: Skymap): void;
//# sourceMappingURL=preparation.d.ts.map