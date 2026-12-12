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
                if (!(v in colours)) throw new Error(`invalid colour ${v}`);
                return [k, colours[v][mode]];
            })
        )
    })),
    colors: Object.fromEntries(
        [...Object.entries(base.colors), ...Object.entries(overrides[mode].colors)].map(
            ([k, v]) => {
                if (!(v in colours)) throw new Error(`invalid colour ${v}`);
                return [k, colours[v][mode]];
            }
        )
    )
}));

await writeFile("../dist/light.json", JSON.stringify(light, null, 4));
await writeFile("../dist/dark.json", JSON.stringify(dark, null, 4));
