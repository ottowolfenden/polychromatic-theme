import { writeFile } from "node:fs/promises";
import defs from "./icon-defs.json" with { type: "json" };

const [colourIconDefs, monoIconDefs] = ["", "-mono"].map(type =>
    Object.fromEntries(
        ["light", "dark"].flatMap(mode =>
            defs.map(d => [
                `${d.svg}-${mode}`,
                { iconPath: `./svgs/${mode}${type}/${d.svg}-${d.colour}.svg` }
            ])
        )
    )
);

const [lightMapping, darkMapping] = ["light", "dark"].map(mode => ({
    ...Object.fromEntries(
        ["file", "folder", "folderExpanded"].map(k => [
            k,
            `${defs.find(d => d.purpose == k).svg}-${mode}`
        ])
    ),
    ...Object.fromEntries(
        ["fileNames", "fileExtensions", "languageIds"].map(k => [
            k,
            Object.fromEntries(
                defs.flatMap(d =>
                    (Array.isArray(d.purpose[k]) ? d.purpose[k] : []).map(f => [
                        f,
                        `${d.svg}-${mode}`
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

await writeFile("dist/file-icon-theme-mono.json", JSON.stringify(monoTheme, null, 4), "utf-8");
await writeFile("dist/file-icon-theme.json", JSON.stringify(colourTheme, null, 4), "utf-8");
