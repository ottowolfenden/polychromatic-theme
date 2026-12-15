import fs from "fs";
import productIconTheme from "../dist/product-icon-theme.json" with { type: "json" };
import codiconMapping from "./codicon-mapping.json" with { type: "json" };
import codiconAliases from "./codicon-aliases.json" with { type: "json" };
import ligatureCodepoints from "./ligature-codepoints.json" with { type: "json" };
import { toJSON } from "../../defs.mjs";

const getCodepoint = (lig: string) =>
    (ligatureCodepoints as Record<string, string>)[lig]!.replace("U+", "\\").toLowerCase();

const getAliases = (name: string) =>
    name in codiconAliases ? codiconAliases[name as keyof typeof codiconAliases] : [];

const getIconDef = (id: string) =>
    id in productIconTheme.iconDefinitions
        ? productIconTheme.iconDefinitions[id as keyof typeof productIconTheme.iconDefinitions]
        : {};

productIconTheme.iconDefinitions = Object.fromEntries(
    Object.entries(codiconMapping).flatMap(([codicon, iconData]) =>
        [...getAliases(codicon), codicon].map(id => {
            if (!iconData) return [];
            const fontId = iconData.startsWith("fill:") ? "fill" : "normal";
            const icon = iconData.replace("fill:", "");
            let hex: string;
            if (icon.startsWith("\\")) hex = icon;
            else if (icon in ligatureCodepoints) hex = getCodepoint(icon);
            else throw Error(`invalid icon: ${icon}`);
            if (!hex.startsWith("\\") || hex.length < 5) throw Error(`invalid: ${id}`);
            const def = { fontCharacter: hex, fontId };
            if (toJSON(getIconDef(id)) !== toJSON(def))
                console.log(`${id} <- ${icon} (${fontId})`);
            return [id, def];
        })
    )
);

fs.writeFileSync("../dist/product-icon-theme.json", toJSON(productIconTheme));
