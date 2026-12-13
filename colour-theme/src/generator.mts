import { type ColourKey, type Mode, colours, modes } from "../../defs.mjs";
import { writeFile } from "node:fs/promises";
import base from "./base.json" with { type: "json" };
import overrides from "./overrides.json" with { type: "json" };

const toHexString = (str: string, mode: Mode) => {
    if (str == "@0") return "#fff0";
    const [key, percent] = str.split("@") as [ColourKey | undefined, string | undefined];
    if (key === undefined || !(key in colours)) return str;
    if (percent === undefined) return colours[key][mode];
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
            Object.entries(obj.settings).map(([k, v]) => {
                const isColourKey = ["foreground", "background"].includes(k);
                if (isColourKey && !v.startsWith("#")) return [k, toHexString(v, mode)];
                if (isColourKey) console.log(`invalid colour ${v}`);
                return [k, v];
            })
        )
    })),
    colors: Object.fromEntries(
        [...Object.entries(base.colors), ...Object.entries(overrides[mode].colors)].map(
            ([k, v]) => {
                if (!v.startsWith("#")) return [k, toHexString(v, mode)];
                console.log(`invalid colour ${v}`);
                return [k, v];
            }
        )
    )
}));

await writeFile("../dist/light.json", JSON.stringify(light, null, 4));
await writeFile("../dist/dark.json", JSON.stringify(dark, null, 4));
