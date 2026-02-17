import { Config, Feature, FeatureDSOProperties, FeatureStarProperties, Skymaps } from '../types/index.js';
export declare function clip(a0: number, a1: number, b0: number, b1: number): 1 | 0;
export declare function setStyle(sm: Skymaps, s: any): void;
export declare function setTextStyle(sm: Skymaps, s: any): void;
export declare function setStyleA(sm: Skymaps, rank: number, s: any): void;
export declare function setSkyStyle(sm: Skymaps, dist: number, pt: [number, number]): void;
export declare function dsoDisplay(sm: Skymaps, prop: FeatureDSOProperties, limit: number): boolean;
export declare function dsoSymbol(sm: Skymaps, prop: FeatureDSOProperties, pt: any): number;
export declare function dsoShape(sm: Skymaps, type?: string): string;
export declare function dsoSize(sm: Skymaps, prop: FeatureDSOProperties): number;
export declare function dsoName(sm: Skymaps, d: Feature): any;
export declare function starDesignation(sm: Skymaps, id: string): any;
export declare function starPropername(sm: Skymaps, id: string): any;
export declare function starSize(sm: Skymaps, props: FeatureStarProperties): number;
export declare function darkenColor(hex: string, factor?: number): string;
export declare function invertHexLight(hex: string, minLightness?: number): string;
export declare function starColor(sm: Skymaps, props: FeatureStarProperties): any;
export declare function constName(sm: Skymaps, d: Feature): any;
export declare function planetSize(sm: Skymaps, d: any): number;
export declare function planetSymbol(sm: Skymaps, s: string): string;
export declare function gridOrientation(sm: Skymaps, pos: number[], orient: string): number[];
export declare function getGridValues(type: string, loc: any, config: Config): {
    type: string;
    id: number;
    properties: {};
    geometry: {
        type: string;
    };
}[];
export declare function getPlanet(sm: Skymaps, id: string, dt: Date): undefined;
//# sourceMappingURL=helpers.d.ts.map