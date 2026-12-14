import { type ColourKey, type Mode, colours, modes } from "../../defs.mjs";
import { writeFile } from "node:fs/promises";
import base from "./base.json" with { type: "json" };
import overrides from "./overrides.json" with { type: "json" };

const toHexString = (str: string, mode: Mode) => {
    if (str == "@0") return "#fff0";
    const [key, percent] = str.split("@") as [ColourKey | undefined, string | undefined];
    if (!key || !(key in colours)) throw new Error(`invalid colour ${key}`);
    if (!percent) return colours[key][mode];
    const alpha = Math.round((+percent / 100) * 0xff)
        .toString(16)
        .padStart(2, "0");
    return `${colours[key][mode]}${alpha}`;
};

const [light, dark] = modes.map(mode => ({
    ...overrides[mode],
    ...base,
    tokenColors: [...base.tokenColors, ...overrides[mode].tokenColors].map(obj => ({
        ...obj,
        settings: Object.fromEntries(
            Object.entries(obj.settings).map(([k, v]) => [
                k,
                ["foreground", "background"].includes(k) ? toHexString(v, mode) : v
            ])
        )
    })),
    colors: Object.fromEntries(
        Object.entries({
            ...base.colors,
            ...overrides[mode].colors
        }).map(([k, v]) => [k, toHexString(v, mode)])
    )
}));

await writeFile("../dist/light.json", JSON.stringify(light, null, 4));
await writeFile("../dist/dark.json", JSON.stringify(dark, null, 4));
