import { RotationUpdatedConfig, Skymap } from './types';
export declare function updateTransformation(sm: Skymap): void;
export declare function refreshSizes(sm: Skymap): void;
export declare function resizeCanvas(sm: Skymap): void;
export declare function resizeAndRedraw(sm: Skymap): Promise<void>;
export declare function rotate(sm: Skymap, newConfig: RotationUpdatedConfig): Promise<number>;
//# sourceMappingURL=update.d.ts.map