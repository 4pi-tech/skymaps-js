import { RotationUpdatedConfig, Skymaps } from './types';
export declare function updateInteraction(sm: Skymaps): void;
export declare function updateProjection(sm: Skymaps): void;
export declare function updateTransformation(sm: Skymaps): void;
export declare function resizeCanvas(sm: Skymaps): void;
export declare function rescaleGeo(sm: Skymaps): void;
export declare function resizeAndRedraw(sm: Skymaps): void;
export declare function rotate(sm: Skymaps, newConfig: RotationUpdatedConfig): number;
export declare function zoomToScale(sm: Skymaps, scale: number, disableAnimation?: boolean): number;
//# sourceMappingURL=update.d.ts.map