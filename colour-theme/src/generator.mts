import {
    type ColourKey,
    type Mode,
    colours,
    modes,
    entriesMap,
    valuesMap
} from "../../defs.mjs";
import { writeFile } from "node:fs/promises";
import base from "./base.json" with { type: "json" };
import overrides from "./overrides.json" with { type: "json" };

const toHexString = (str: string, mode: Mode, { strict } = { strict: true }) => {
    if (str.endsWith("@0")) return "#fff0";
    const [key, percent] = str.split("@") as [ColourKey | undefined, string | undefined];
    if (!key || (!(key in colours) && strict)) throw new Error(`invalid colour ${key}`);
    const hex = key && key in colours ? colours[key][mode] : key;
    if (!percent) return hex;
    const alpha = Math.round(+percent * 2.55)
        .toString(16)
        .padStart(2, "0");
    return `${hex}${alpha}`.toLowerCase();
};

const [lightTheme, darkTheme] = modes.map(mode => ({
    ...overrides[mode],
    ...base,
    tokenColors: [...base.tokenColors, ...overrides[mode].tokenColors].map(obj => ({
        ...obj,
        settings: entriesMap(obj.settings, ([k, v]) => [
            k,
            ["foreground", "background"].includes(k) ? toHexString(v, mode) : v
        ])
    })),
    colors: {
        ...valuesMap(base.colors, v => toHexString(v, mode)),
        ...valuesMap(overrides[mode].colors, v => toHexString(v, mode, { strict: false }))
    }
}));

await writeFile("../dist/light.json", JSON.stringify(lightTheme, null, 4));
await writeFile("../dist/dark.json", JSON.stringify(darkTheme, null, 4));
