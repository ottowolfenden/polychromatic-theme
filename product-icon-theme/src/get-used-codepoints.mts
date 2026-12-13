import { set } from "../../defs.mjs";
import codiconMaterialSymbols from "./codicon-material-symbols.json" with { type: "json" };

console.log(
    set(
        Object.values(codiconMaterialSymbols)
            .filter(s => s !== null)
            .map(s => s.replace("\\", "U+").replace("fill", "").toUpperCase())
    ).join(" ")
);
