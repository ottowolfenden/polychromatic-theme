import { writeFile } from "node:fs/promises";
import {
    purposeKeys,
    iconDefs,
    mainIconDefs,
    modes,
    type IconDef,
    type Mode
} from "../../defs.mjs";

const getIconId = (def: IconDef, mode: Mode) => `${def.svg}-${mode}-${def.colour}`;

const [colourIconDefs, monoIconDefs] = ["", "-mono"].map(type =>
    Object.fromEntries(
        modes.flatMap(mode =>
            iconDefs.map(d => [
                getIconId(d, mode),
                { iconPath: `./svgs/${mode}${type}/${d.svg}-${d.colour}.svg` }
            ])
        )
    )
);

const [lightMapping, darkMapping] = modes.map(mode => ({
    ...Object.fromEntries(
        ["file", "folder", "folderExpanded"].map(k => {
            const def = iconDefs.find(d => d.purpose == k);
            if (!def) throw new Error(`${k} missing`);
            return [k, getIconId(def, mode)];
        })
    ),
    ...Object.fromEntries(
        purposeKeys.map(k => [
            k,
            Object.fromEntries(
                mainIconDefs.flatMap(d =>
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
