import coloursJson from "./colours.json" with { type: "json" };
import iconDefsJson from "./file-icon-theme/src/icon-defs.json" with { type: "json" };
import ligatureCodepoints from "./product-icon-theme/src/ligature-codepoints.json" with { type: "json" };

export const toJSON = (obj: any) => JSON.stringify(obj, null, 4);
export const set = <T,>(arr: Iterable<T>): T[] => [...new Set(arr)];
export const entriesMap = <T, U>(
    obj: Record<string, T> | ArrayLike<T>,
    fn: (value: [string, T], index: number, array: [string, T][]) => [string, U]
): Record<string, U> => Object.fromEntries(Object.entries(obj).map(fn));
export const valuesMap = <T, U>(
    obj: Record<string, T> | ArrayLike<T>,
    fn: (value: T, index: number, array: [string, T][]) => U
): Record<string, U> =>
    Object.fromEntries(Object.entries(obj).map(([k, v], i, arr) => [k, fn(v, i, arr)]));
export const iconToChar = (icon: string) => {
    icon = icon.replace("fill:", "");
    if (!(icon in ligatureCodepoints)) throw Error(`invalid icon: ${icon}`);
    return (ligatureCodepoints as Record<string, string>)
        [icon]!.replace("U+", "\\")
        .toLowerCase();
};

export const modes = ["light", "dark"] as const;
export const matchKeys = ["fileExtensions", "languageIds", "fileNames"] as const;
export const specialMatches = ["file", "folder", "folderExpanded"] as const;
export const colours = coloursJson;
export const iconDefs = iconDefsJson.filter(
    d => !specialMatches.some(k => k == d.match)
) as IconDef[];
export const allIconDefs = iconDefsJson as (IconDef & {
    match: Partial<Match> | (typeof specialMatches)[number];
})[];

export type ColourKey = keyof typeof colours;
export type Mode = (typeof modes)[number];
export type Match = Record<(typeof matchKeys)[number], string[]>;
export type IconDef = {
    svg: string;
    colour: ColourKey;
    match: Partial<Match>;
};
