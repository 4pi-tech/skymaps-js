import { RotationUpdatedConfig, Skymap } from './types';
export declare function updateInteraction(sm: Skymap): void;
export declare function updateProjection(sm: Skymap): void;
export declare function updateTransformation(sm: Skymap): void;
export declare function resizeCanvas(sm: Skymap): void;
export declare function rescaleGeo(sm: Skymap): void;
export declare function resizeAndRedraw(sm: Skymap): void;
export declare function rotate(sm: Skymap, newConfig: RotationUpdatedConfig): number;
export declare function zoomToScale(sm: Skymap, scale: number, disableAnimation?: boolean): number;
//# sourceMappingURL=update.d.ts.map