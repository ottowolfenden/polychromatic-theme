import coloursJson from "./colours.json" with { type: "json" };
import iconDefsJson from "./file-icon-theme/src/icon-defs.json" with { type: "json" };

export const set = (arr: Iterable<unknown>) => [...new Set(arr)];

export const modes = ["light", "dark"] as const;
export const purposeKeys = ["fileExtensions", "languageIds", "fileNames"] as const;
export const specialPurposeKeys = ["file", "folder", "folderExpanded"] as const;
export const iconDefs = iconDefsJson as IconDef[];
export const mainIconDefs = iconDefsJson.filter(
    d => typeof d.purpose !== "string"
) as MainIconDef[];
export const colours = coloursJson;

export type ColourKey = keyof typeof colours;
export type Mode = (typeof modes)[number];
export type Purpose = Record<(typeof purposeKeys)[number], string[]>;
export type IconDef = {
    svg: string;
    colour: ColourKey;
    purpose: (typeof specialPurposeKeys)[number] | Partial<Purpose>;
};
export type MainIconDef = Omit<IconDef, "purpose"> & {
    purpose: Exclude<IconDef["purpose"], (typeof specialPurposeKeys)[number]>;
};
