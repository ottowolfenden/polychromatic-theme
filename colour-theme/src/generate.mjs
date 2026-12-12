import { writeFile } from "node:fs/promises";
import base from "./base.json" with { type: "json" };
import overrides from "./overrides.json" with { type: "json" };
import colours from "../../colours.json" with { type: "json" };

const [light, dark] = ["light", "dark"].map(mode => ({
    ...overrides[mode],
    ...base,
    tokenColors: [...base.tokenColors, ...overrides[mode].tokenColors].map(obj => ({
        ...obj,
        settings: Object.fromEntries(
            Object.entries(obj.settings).map(([k, v]) => {
                const isColourKey = ["foreground", "background"].includes(k);
                if (isColourKey && v in colours) return [k, colours[v][mode]];
                if (isColourKey) console.log(`invalid colour ${v}`);
                return [k, v];
            })
        )
    })),
    colors: Object.fromEntries(
        [...Object.entries(base.colors), ...Object.entries(overrides[mode].colors)].map(
            ([k, v]) => {
                if (v in colours) return [k, colours[v][mode]];
                console.log(`invalid colour ${v}`);
                return [k, v];
            }
        )
    )
}));

await writeFile("../dist/light.json", JSON.stringify(light, null, 4));
await writeFile("../dist/dark.json", JSON.stringify(dark, null, 4));
