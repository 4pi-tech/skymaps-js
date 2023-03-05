import { Skymap } from '../types';
export declare function refreshDrawParams(sm: Skymap): void;
export declare function clearCanvas(sm: Skymap): void;
export declare function drawOutline(sm: Skymap, stroke?: boolean): void;
export declare function drawMilkyWay(sm: Skymap): Promise<void>;
export declare function drawPlaneLines(sm: Skymap): void;
export declare function drawGraticule(sm: Skymap): void;
export declare function drawConstellations(sm: Skymap): Promise<void>;
export declare function drawStars(sm: Skymap): Promise<void>;
export declare function drawDSOs(sm: Skymap): Promise<void>;
export declare function drawPlanets(sm: Skymap): Promise<void>;
export declare function drawCustomData(sm: Skymap): void;
//# sourceMappingURL=draw.d.ts.map