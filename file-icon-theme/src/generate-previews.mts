import { readdir, readFile, writeFile } from "fs/promises";
import { DOMParser, XMLSerializer } from "@xmldom/xmldom";
import { colours, modes, allIconDefs } from "../../defs.mjs";
import sharp from "sharp";

const cols = 15;
const size = 24;
const gap = 16;
const padding = 16;
const outDir = "../../assets/previews";

await Promise.all(
    modes.map(async mode => {
        const files = (await readdir(`../dist/svgs/${mode}`)).sort((a, b) => {
            const [indexA, indexB] = [a, b]
                .map(s => s.split("."))
                .map(([svg, colour]) =>
                    allIconDefs.findIndex(d => d.svg == svg && d.colour == colour)
                );
            if (indexA === undefined || indexB === undefined)
                throw new Error(`failed to find icon def for ${a} and/or ${b}`);
            return indexA - indexB;
        });
        const rows = Math.ceil(files.length / cols);
        const actualCols = Math.min(files.length, cols);
        const width = actualCols * size + (actualCols - 1) * gap + padding * 2;
        const height = rows * size + (rows - 1) * gap + padding * 2;
        const doc = new DOMParser().parseFromString(
            `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
                <rect width="100%" height="100%" fill="${colours.bg2[mode]}"/>
            </svg>`,
            "image/svg+xml"
        );

        await Promise.all(
            files.map(async (file, i) => {
                const svg = new DOMParser().parseFromString(
                    await readFile(`../dist/svgs/${mode}/${file}`, "utf8"),
                    "image/svg+xml"
                ).documentElement;
                if (!svg) throw new Error(`failed to parse svg ${file}`);
                const group = doc.createElementNS("http://www.w3.org/2000/svg", "g");
                group.setAttribute(
                    "transform",
                    `translate(
                        ${padding + (i % cols) * (size + gap)},
                        ${padding + Math.floor(i / cols) * (size + gap)}
                    )`
                );
                group.appendChild(doc.importNode(svg, true));
                doc.documentElement?.appendChild(group);
            })
        );

        await writeFile(`${outDir}/${mode}.svg`, new XMLSerializer().serializeToString(doc));
        await sharp(`${outDir}/${mode}.svg`, { density: 400 })
            .webp()
            .toFile(`${outDir}/${mode}.webp`);
        console.log(`generated ${mode} file icon theme preview`);
    })
);
