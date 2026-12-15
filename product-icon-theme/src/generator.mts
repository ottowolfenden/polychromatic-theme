import fs from "fs";
import productIconTheme from "../dist/product-icon-theme.json" with { type: "json" };
import codiconMapping from "./codicon-mapping.json" with { type: "json" };
import codiconAliases from "./codicon-aliases.json" with { type: "json" };
import ligatureCodepoints from "./ligature-codepoints.json" with { type: "json" };
import { toJSON } from "../../defs.mjs";

export const iconToChar = (icon: string) => {
    icon = icon.replace("fill:", "");
    if (icon.startsWith("\\")) return icon;
    else if (icon in ligatureCodepoints)
        return (ligatureCodepoints as Record<string, string>)
            [icon]!.replace("U+", "\\")
            .toLowerCase();
    throw Error(`invalid icon: ${icon}`);
};

const getAliases = (name: string) =>
    name in codiconAliases ? codiconAliases[name as keyof typeof codiconAliases] : [];

const getIconDef = (id: string) =>
    id in productIconTheme.iconDefinitions
        ? productIconTheme.iconDefinitions[id as keyof typeof productIconTheme.iconDefinitions]
        : {};

productIconTheme.iconDefinitions = Object.fromEntries(
    Object.entries(codiconMapping).flatMap(([codicon, icon]) =>
        [...getAliases(codicon), codicon].map(id => {
            if (!icon) return [];
            const fontId = icon.startsWith("fill:") ? "fill" : "normal";
            const def = { fontCharacter: iconToChar(icon), fontId };
            if (toJSON(getIconDef(id)) !== toJSON(def))
                console.log(`${id} <- ${icon} (${fontId})`);
            return [id, def];
        })
    )
);

fs.writeFileSync("../dist/product-icon-theme.json", toJSON(productIconTheme));
