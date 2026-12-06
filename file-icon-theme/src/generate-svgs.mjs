import { readFile, writeFile } from "node:fs/promises";
import { DOMParser, XMLSerializer } from "@xmldom/xmldom";
import defs from "./icons.json" with { type: "json" };
import colours from "../../colours.json" with { type: "json" };

const accentedFolderIconsInMono = true;

const changeColour = (svg, colour) => {
    const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
    doc.documentElement.setAttribute("fill", colour);
    [...doc.getElementsByTagName("*")].forEach(el => {
        if (el.hasAttribute("fill")) el.setAttribute("fill", colour);
        if (el.hasAttribute("stroke")) el.setAttribute("stroke", colour);
    });
    return new XMLSerializer().serializeToString(doc);
};

defs.forEach(async def => {
    const original = await readFile(`src/svgs/${def.svg}.svg`, "utf-8");
    Object.entries({
        "dist/svgs/light-mono": colours.fg2.light,
        "dist/svgs/dark-mono": colours.fg2.dark,
        "dist/svgs/light": colours[def.colour].light,
        "dist/svgs/dark": colours[def.colour].dark
    }).forEach(async ([path, colour]) => {
        let forceLightBlue = accentedFolderIconsInMono && def.purpose == "folderExpanded";
        await writeFile(
            `${path}/${def.svg}-${def.colour}.svg`,
            changeColour(
                original,
                forceLightBlue
                    ? path.includes("dark")
                        ? colours.lightblue.dark
                        : colours.lightblue.light
                    : colour
            )
        );
    });
});
