import { ProjectionMap } from './types/index.js';
export declare const ANIMDISTANCE = 0.035;
export declare const ANIMSCALE = 1.4;
export declare const ANIMINTERVAL_R = 2000;
export declare const ANIMINTERVAL_P = 2500;
export declare const ANIMINTERVAL_Z = 1500;
export declare const ZOOM_EXTENT = 10;
export declare const ZOOM_LEVEL = 1;
export declare const EMPTY_CUSTOM_DATA: {
    points: {
        type: string;
        features: never[];
    };
    lines: {
        type: string;
        features: never[];
    };
};
export declare const BVCOLOR: import('d3-scale').ScaleQuantize<string>;
export declare const PROJECTIONS: ProjectionMap;
export declare var FORMATS: {
    starnames: {
        iau: {
            designation: {
                desig: string;
                bayer: string;
                flam: string;
                var: string;
                gl: string;
                hd: string;
                hip: string;
            };
            propername: {
                name: string;
                ar: string;
                zh: string;
                en: string;
                fi: string;
                fr: string;
                de: string;
                el: string;
                he: string;
                hi: string;
                it: string;
                ja: string;
                ko: string;
                la: string;
                fa: string;
                ru: string;
                es: string;
                tr: string;
            };
        };
        cn: {
            propername: {
                name: string;
                en: string;
                pinyin: string;
            };
            designation: {
                desig: string;
            };
        };
    };
    constellations: {
        iau: {
            names: {
                desig: string;
                name: string;
                ar: string;
                zh: string;
                cz: string;
                en: string;
                ee: string;
                fi: string;
                fr: string;
                de: string;
                el: string;
                he: string;
                hi: string;
                it: string;
                ja: string;
                sw: string;
                ko: string;
                la: string;
                fa: string;
                ru: string;
                es: string;
                tr: string;
            };
        };
        cn: {
            names: {
                name: string;
                en: string;
                pinyin: string;
            };
        };
    };
    planets: {
        iau: {
            symbol: {
                symbol: string;
                letter: string;
                disk: string;
            };
            names: {
                desig: string;
                ar: string;
                zh: string;
                en: string;
                fr: string;
                de: string;
                el: string;
                he: string;
                hi: string;
                it: string;
                ja: string;
                ko: string;
                la: string;
                fa: string;
                ru: string;
                es: string;
            };
        };
        cn: {
            symbol: {
                symbol: string;
                letter: string;
                disk: string;
            };
            names: {
                desig: string;
                name: string;
                pinyin: string;
                en: string;
            };
        };
    };
    dsonames: {
        iau: {
            names: {
                desig: string;
                name: string;
                ar: string;
                zh: string;
                fi: string;
                fr: string;
                de: string;
                el: string;
                hi: string;
                it: string;
                ja: string;
                ko: string;
                la: string;
                fa: string;
                ru: string;
                es: string;
                tr: string;
            };
        };
        cn: {
            names: {
                desig: string;
                name: string;
                pinyin: string;
                en: string;
            };
        };
    };
};
export declare const formats_all: {
    iau: string[];
    cn: string[];
};
//# sourceMappingURL=constants.d.ts.map