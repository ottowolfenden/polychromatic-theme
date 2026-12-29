import fs from "fs";
import base from "./base.json" with { type: "json" };
import codiconMapping from "./codicon-mapping.json" with { type: "json" };
import codiconAliases from "./codicon-aliases.json" with { type: "json" };
import { iconToChar } from "../../defs.mjs";

const getAliases = (name: string) =>
    name in codiconAliases ? codiconAliases[name as keyof typeof codiconAliases] : [];

const iconDefinitions = Object.fromEntries(
    Object.entries(codiconMapping).flatMap(([codicon, icon]) =>
        [...getAliases(codicon), codicon].map(id => {
            if (!icon) return [];
            const fontId = icon.startsWith("fill:") ? "fill" : "normal";
            const def = { fontCharacter: iconToChar(icon), fontId };
            return [id, def];
        })
    )
);

fs.writeFileSync(
    "../dist/product-icon-theme.json",
    JSON.stringify({ ...base, iconDefinitions })
);
