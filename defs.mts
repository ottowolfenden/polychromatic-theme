import coloursJson from "./colours.json" with { type: "json" };
import iconDefsJson from "./file-icon-theme/src/icon-defs.json" with { type: "json" };

export const set = (arr: Iterable<unknown>) => [...new Set(arr)];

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
