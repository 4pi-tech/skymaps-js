import { GeoJsonData, Skymaps } from '../types/index.js';
export declare function prepareDrawing(sm: Skymaps): Promise<void>;
export declare function prepareOutlineDrawing(sm: Skymaps): void;
export declare function prepareBackgroundDrawing(sm: Skymaps): void;
export declare function prepareGraticuleDrawing(sm: Skymaps): void;
export declare function preparePlaneLinesDrawing(sm: Skymaps): void;
export declare function prepareMilkyWayDrawing(sm: Skymaps, data: GeoJsonData): void;
export declare function prepareConstellationNamesDrawing(sm: Skymaps, data: GeoJsonData): void;
export declare function prepareConstellationBordersDrawing(sm: Skymaps, data: GeoJsonData): void;
export declare function prepareConstellationLinesDrawing(sm: Skymaps, data: GeoJsonData): void;
export declare function prepareStarsDrawing(sm: Skymaps, data: GeoJsonData): void;
export declare function prepareDSOsDrawing(sm: Skymaps, data: GeoJsonData): void;
export declare function preparePlanetsDrawing(sm: Skymaps, data: any): void;
export declare function prepareCustomDrawing(sm: Skymaps, className: string, attrName: string, data: GeoJsonData): void;
//# sourceMappingURL=preparation.d.ts.map