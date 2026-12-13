import { readFile, writeFile } from "node:fs/promises";
import { DOMParser, XMLSerializer } from "@xmldom/xmldom";
import defs from "./icon-defs.json" with { type: "json" };
import colours from "../../colours.json" with { type: "json" };

const accentedFolderIconsInMono = true;

const changeColour = (svg: string, colour: string) => {
    const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
    if (!doc.documentElement) throw new Error("no element found");
    doc.documentElement.setAttribute("fill", colour);
    [...doc.getElementsByTagName("*")].forEach(el => {
        if (el.hasAttribute("fill")) el.setAttribute("fill", colour);
        if (el.hasAttribute("stroke")) el.setAttribute("stroke", colour);
    });
    return new XMLSerializer().serializeToString(doc);
};

defs.forEach(async def => {
    const original = await readFile(`svgs/${def.svg}.svg`, "utf-8");
    if (!(def.colour in colours)) throw new Error(`unrecognised colour ${def.colour}`);
    Object.entries({
        "../dist/svgs/light-mono": colours.fg2.light,
        "../dist/svgs/dark-mono": colours.fg2.dark,
        "../dist/svgs/light": colours[def.colour as keyof typeof colours].light,
        "../dist/svgs/dark": colours[def.colour as keyof typeof colours].dark
    }).forEach(async ([path, colour]) => {
        if (accentedFolderIconsInMono && def.purpose == "folderExpanded")
            colour = path.includes("dark") ? colours.lightblue.dark : colours.lightblue.light;
        await writeFile(
            `${path}/${def.svg}-${def.colour}.svg`,
            changeColour(original, colour)
        );
    });
});
