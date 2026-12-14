import fs from "fs";
import productIconTheme from "../dist/product-icon-theme.json" with { type: "json" };
import codiconMaterialSymbols from "./codicon-material-symbols.json" with { type: "json" };
import codiconVscIds from "./codicon-vsc-ids.json" with { type: "json" };
import { toJSON } from "../../defs.mjs";

const getVscIds = (name: string) =>
    name in codiconVscIds ? codiconVscIds[name as keyof typeof codiconVscIds] : [];

const getIconDef = (id: string) =>
    id in productIconTheme.iconDefinitions
        ? productIconTheme.iconDefinitions[id as keyof typeof productIconTheme.iconDefinitions]
        : {};

productIconTheme.iconDefinitions = Object.fromEntries(
    Object.entries(codiconMaterialSymbols).flatMap(([name, inp]) =>
        [...getVscIds(name), name].map(id => {
            const fontId = inp?.startsWith("fill") ? "fill" : "normal";
            const hex = inp?.replace("fill", "");
            if (hex === undefined) return [];
            if (!hex.startsWith("\\") || hex.length < 5) throw Error(`invalid: ${id}`);
            const def = { fontCharacter: hex, fontId };
            if (toJSON(getIconDef(id)) !== toJSON(def))
                console.log(`${id} <- ${hex} (${fontId})`);
            return [id, def];
        })
    )
);

fs.writeFileSync("../dist/product-icon-theme.json", toJSON(productIconTheme));
