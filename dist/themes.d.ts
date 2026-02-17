import { Config, SkymapThemeDefinition, SkymapThemeName } from './types/index.js';
export declare const defaultSkymapTheme: SkymapThemeName;
export declare const skymapThemes: SkymapThemeDefinition[];
export declare function isSkymapThemeName(value: unknown): value is SkymapThemeName;
export declare function getSkymapThemeConfig(name: SkymapThemeName): Partial<Config>;
//# sourceMappingURL=themes.d.ts.map