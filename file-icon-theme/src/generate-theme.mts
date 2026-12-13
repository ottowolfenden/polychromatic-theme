import { writeFile } from "node:fs/promises";
import defsJson from "./icon-defs.json" with { type: "json" };

const modes = ["light", "dark"] as Mode[];

const defs = defsJson as IconDef[];

const getIconId = (def: IconDef, mode: Mode) => `${def.svg}-${mode}-${def.colour}`;

const [colourIconDefs, monoIconDefs] = ["", "-mono"].map(type =>
    Object.fromEntries(
        modes.flatMap(mode =>
            defs.map(d => [
                getIconId(d, mode),
                { iconPath: `./svgs/${mode}${type}/${d.svg}-${d.colour}.svg` }
            ])
        )
    )
);

const [lightMapping, darkMapping] = modes.map(mode => ({
    ...Object.fromEntries(
        ["file", "folder", "folderExpanded"].map(k => {
            const def = defs.find(d => d.purpose == k);
            if (!def) throw new Error(`${k} missing`);
            return [k, getIconId(def, mode)];
        })
    ),
    ...Object.fromEntries(
        (["fileNames", "fileExtensions", "languageIds"] as const).map(k => [
            k,
            Object.fromEntries(
                defs.flatMap(d =>
                    (Array.isArray(d.purpose[k]) ? d.purpose[k] : []).map(f => [
                        f,
                        getIconId(d, mode)
                    ])
                )
            )
        ])
    )
}));

const [monoTheme, colourTheme] = [monoIconDefs, colourIconDefs].map(iconDefinitions => ({
    hidesExplorerArrows: true,
    ...darkMapping,
    light: lightMapping,
    iconDefinitions
}));

await writeFile(
    "../dist/file-icon-theme-mono.json",
    JSON.stringify(monoTheme, null, 4),
    "utf-8"
);
await writeFile("../dist/file-icon-theme.json", JSON.stringify(colourTheme, null, 4), "utf-8");
