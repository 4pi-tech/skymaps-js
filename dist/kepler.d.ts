export declare const Trig: {
    sinh: (val: any) => number;
    cosh: (val: any) => number;
    tanh: (val: any) => number;
    asinh: (val: any) => number;
    acosh: (val: any) => number;
    normalize0: (val: any) => number;
    normalize: (val: any) => number;
    cartesian: (p: any) => {
        x: number;
        y: number;
        z: number;
    };
    spherical: (p: any) => number[];
    distance: (p1: any, p2: any) => number;
};
export declare const Kepler: () => {
    (date: any): any;
    cartesian(): {};
    spherical(): {};
    equatorial(pos: any): {};
    transpose(): {};
    elements(_: any): any;
    params(_: any): any;
    parentBody(_: any): string | any;
    id(_: any): any;
    Name(_: any): any;
    symbol(_: any): any;
};
//# sourceMappingURL=kepler.d.ts.map