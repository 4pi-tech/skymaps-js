import { Config, Constellations, Feature, GeoJsonData } from '../types';
declare function prepareMWBackground(data: any): any;
declare function prepareConstellationList(features: Feature[]): Constellations;
declare function preparePlanetKeplerData(planetsData: GeoJsonData, config: Config): {
    data: any[];
    origin: any;
};
export { prepareMWBackground, prepareConstellationList, preparePlanetKeplerData };
//# sourceMappingURL=preparators.d.ts.map