import coloursJSON from "./colours.json" with { type: "json" };
import iconDefsJSON from "./file-icon-theme/src/icon-defs.json" with { type: "json" };
import baseJSON from "./colour-theme/src/base.json" with { type: "json" };
import overridesJSON from "./colour-theme/src/overrides.json" with { type: "json" };
import ligatureCodepoints from "./product-icon-theme/src/ligature-codepoints.json" with { type: "json" };

export const modes = ["light", "dark"] as const;
export const matchKeys = ["fileExtensions", "languageIds", "fileNames"] as const;
export const specialMatches = ["file", "folder", "folderExpanded"] as const;
export const colours = coloursJSON;
export const colourTheme = baseJSON as ColourTheme;
export const colourThemeOverrides = overridesJSON as Record<Mode, ColourTheme>;
export const iconDefs = iconDefsJSON.filter(
    d => !specialMatches.some(k => k == d.match)
) as IconDef[];
export const allIconDefs = iconDefsJSON as (IconDef & {
    match: Partial<Match> | (typeof specialMatches)[number];
})[];

export type ColourKey = keyof typeof colours;
export type Mode = (typeof modes)[number];
export type Match = Record<(typeof matchKeys)[number], string[]>;
export type FontStyle = "bold" | "italic bold" | "italic" | "normal" | "underline";
export type SemanticToken = ColourKey | { foreground: string; fontStyle?: FontStyle };
export type IconDef = {
    svg: string;
    colour: ColourKey;
    match: Partial<Match>;
};
export type ColourTheme = {
    name?: string;
    semanticHighlighting?: boolean;
    tokenColors?: {
        name?: string;
        scope?: string | string[];
        settings: { background?: ColourKey; foreground?: ColourKey; fontStyle?: FontStyle };
    }[];
    semanticTokenColors?: Record<string, SemanticToken>;
    colors?: Record<string, ColourKey>;
};

export const set = <T,>(arr: Iterable<T>): T[] => [...new Set(arr)];

export const entriesMap = <T, U>(
    obj: Record<string, T> | ArrayLike<T>,
    fn: (value: [string, T], index: number, array: [string, T][]) => [string, U]
): Record<string, U> => Object.fromEntries(Object.entries(obj).map(fn));

export const entriesFlatMap = <T, U>(
    obj: Record<string, T>,
    fn: (value: [string, T], index: number, array: [string, T][]) => [string, U][]
): Record<string, U> => Object.fromEntries(Object.entries(obj).flatMap(fn));

export const valuesMap = <T, U>(
    obj: Record<string, T> | ArrayLike<T>,
    fn: (value: T, index: number, array: [string, T][]) => U
): Record<string, U> =>
    Object.fromEntries(Object.entries(obj).map(([k, v], i, arr) => [k, fn(v, i, arr)]));

export const mergeMap = <T, U>(
    objs: Record<string, T>[],
    fn: (value: T, index: number, array: [string, T][]) => U
): Record<string, U> => Object.assign({}, ...objs.map(obj => valuesMap(obj, fn)));

export const iconToChar = (icon: string) => {
    icon = icon.replace("fill:", "");
    if (!(icon in ligatureCodepoints)) throw Error(`invalid icon: ${icon}`);
    return (ligatureCodepoints as Record<string, string>)
        [icon]!.replace("U+", "\\")
        .toLowerCase();
};
