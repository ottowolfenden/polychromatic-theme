import { writeFile } from "node:fs/promises";
import type { ColourKey, Mode, SemanticToken } from "../../defs.mjs";
import {
    colours,
    modes,
    entriesMap,
    valuesMap,
    mergeMap,
    colourTheme,
    colourThemeOverrides
} from "../../defs.mjs";

const normalise = (token: SemanticToken): Exclude<SemanticToken, ColourKey> =>
    typeof token === "string" ? { foreground: token } : token;

const toHexString = (str: string, mode: Mode) => {
    if (str.endsWith("@0")) return "#fff0";
    const [key, percent] = str.split("@") as [ColourKey | undefined, string | undefined];
    if (!key) throw new Error(`invalid colour ${key} ${str}`);
    const hex = key && key in colours ? colours[key][mode] : key;
    if (!percent) return hex;
    const alpha = Math.round(+percent * 2.55)
        .toString(16)
        .padStart(2, "0");
    return `${hex}${alpha}`.toLowerCase();
};

[
    ...Object.values(colourTheme.semanticTokenColors ?? {})
        .map(normalise)
        .map(v => v.foreground),
    ...Object.values(colourTheme.tokenColors ?? []).flatMap(v => [
        v.settings.foreground,
        v.settings.foreground
    ]),
    ...Object.values(colourTheme.colors ?? {})
]
    .filter(v => v !== undefined)
    .forEach(v => toHexString(v, "dark") + toHexString(v, "light"));

const [lightTheme, darkTheme] = modes.map(mode => ({
    ...colourThemeOverrides[mode],
    ...colourTheme,
    tokenColors: [
        ...(colourTheme.tokenColors ?? []),
        ...(colourThemeOverrides[mode].tokenColors ?? [])
    ].map(obj => ({
        ...obj,
        settings: entriesMap(obj.settings, ([k, v]) => [
            k,
            ["foreground", "background"].includes(k) ? toHexString(v, mode) : v
        ])
    })),
    semanticTokenColors: mergeMap(
        [colourTheme, colourThemeOverrides[mode]].map(o =>
            valuesMap(o.semanticTokenColors ?? {}, normalise)
        ),
        ({ foreground, fontStyle }) =>
            fontStyle
                ? { foreground: toHexString(foreground, mode), fontStyle }
                : toHexString(foreground, mode)
    ),
    colors: mergeMap(
        [colourTheme, colourThemeOverrides[mode]].map(o =>
            valuesMap(o.colors ?? {}, normalise)
        ),
        colors => valuesMap(colors, v => toHexString(v, mode))
    )
}));

await writeFile("../dist/light.json", JSON.stringify(lightTheme));
await writeFile("../dist/dark.json", JSON.stringify(darkTheme));
