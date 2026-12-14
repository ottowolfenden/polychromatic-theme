import coloursJson from "./colours.json" with { type: "json" };
import iconDefsJson from "./file-icon-theme/src/icon-defs.json" with { type: "json" };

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

export const modes = ["light", "dark"] as const;
export const purposeKeys = ["fileExtensions", "languageIds", "fileNames"] as const;
export const specialPurposes = ["file", "folder", "folderExpanded"] as const;
export const colours = coloursJson;
export const iconDefs = iconDefsJson.filter(
    d => !specialPurposes.some(k => k == d.purpose)
) as IconDef[];
export const allIconDefs = iconDefsJson as (IconDef & {
    purpose: Partial<Purpose> | (typeof specialPurposes)[number];
})[];

export type ColourKey = keyof typeof colours;
export type Mode = (typeof modes)[number];
export type Purpose = Record<(typeof purposeKeys)[number], string[]>;
export type IconDef = {
    svg: string;
    colour: ColourKey;
    purpose: Partial<Purpose>;
};
