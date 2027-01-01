import { writeFile } from "node:fs/promises";
import type { ColourKey, SemanticToken } from "../../defs.mjs";
import { colours, modes, entriesMap, valuesMap, mergeMap } from "../../defs.mjs";
import { colourTheme as base } from "../../defs.mjs";
import { colourThemeOverrides as overrides } from "../../defs.mjs";

const normalise = (token: SemanticToken): Exclude<SemanticToken, ColourKey> =>
    typeof token === "string" ? { foreground: token } : token;

const [lightTheme, darkTheme] = modes.map(mode => {
    const toHexString = (str: string) => {
        if (str.endsWith("@0")) return "#fff0";
        const [key, percent] = str.split("@") as [ColourKey | undefined, string | undefined];
        if (!key) throw new Error(`invalid colour ${key}`);
        const hex = key && key in colours ? colours[key][mode] : key;
        if (!percent) return hex;
        const alpha = Math.round(+percent * 2.55)
            .toString(16)
            .padStart(2, "0");
        return `${hex}${alpha}`.toLowerCase();
    };

    [
        ...Object.values(base.semanticTokenColors ?? {})
            .map(normalise)
            .map(v => v.foreground),
        ...Object.values(base.tokenColors ?? []).flatMap(v => [
            v.settings.foreground,
            v.settings.foreground
        ]),
        ...Object.values(base.colors ?? {})
    ]
        .filter(v => v !== undefined)
        .forEach(toHexString);

    return {
        ...base,
        ...overrides[mode],
        tokenColors: [...(base.tokenColors ?? []), ...(overrides[mode].tokenColors ?? [])].map(
            obj => ({
                ...obj,
                settings: entriesMap(obj.settings, ([k, v]) => [
                    k,
                    ["foreground", "background"].includes(k) ? toHexString(v) : v
                ])
            })
        ),
        semanticTokenColors: mergeMap(
            [base, overrides[mode]].map(o =>
                valuesMap(o.semanticTokenColors ?? {}, normalise)
            ),
            ({ foreground, fontStyle }) =>
                fontStyle
                    ? { foreground: toHexString(foreground), fontStyle }
                    : toHexString(foreground)
        ),
        colors: mergeMap([base.colors ?? {}, overrides[mode].colors ?? {}], toHexString)
    };
});

await writeFile("../dist/light.json", JSON.stringify(lightTheme));
await writeFile("../dist/dark.json", JSON.stringify(darkTheme));
