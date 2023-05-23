import { Config, Feature, FeatureDSOProperties, FeatureStarProperties, Skymap } from '../types';
export declare function clip(sm: Skymap, coords: any): 1 | 0;
export declare function setStyle(sm: Skymap, s: any): void;
export declare function setTextStyle(sm: Skymap, s: any): void;
export declare function setStyleA(sm: Skymap, rank: number, s: any): void;
export declare function setSkyStyle(sm: Skymap, dist: number, pt: [number, number]): void;
export declare function dsoDisplay(sm: Skymap, prop: FeatureDSOProperties, limit: number): boolean;
export declare function dsoSymbol(sm: Skymap, prop: FeatureDSOProperties, pt: any): number;
export declare function dsoShape(sm: Skymap, type?: string): string;
export declare function dsoSize(sm: Skymap, prop: FeatureDSOProperties): number;
export declare function dsoName(sm: Skymap, d: Feature): any;
export declare function starDesignation(sm: Skymap, id: string): any;
export declare function starPropername(sm: Skymap, id: string): any;
export declare function starSize(sm: Skymap, props: FeatureStarProperties): number;
export declare function starColor(sm: Skymap, props: FeatureStarProperties): any;
export declare function constName(sm: Skymap, d: Feature): any;
export declare function planetSize(sm: Skymap, d: any): number;
export declare function planetSymbol(sm: Skymap, s: string): string;
export declare function gridOrientation(sm: Skymap, pos: number[], orient: string): number[];
export declare function getGridValues(type: string, loc: any, config: Config): {
    type: string;
    id: number;
    properties: {};
    geometry: {
        type: string;
    };
}[];
export declare function getPlanet(sm: Skymap, id: string, dt: Date): undefined;
//# sourceMappingURL=helpers.d.ts.map