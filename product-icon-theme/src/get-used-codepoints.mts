import { set } from "../../defs.mjs";
import codiconMapping from "./codicon-mapping.json" with { type: "json" };
import ligatureCodepoints from "./ligature-codepoints.json" with { type: "json" };
import { iconToChar } from "../../defs.mjs";

console.log(
    set(
        Object.values(codiconMapping)
            .filter(s => s !== null)
            .map(iconToChar)
    ).join(" ")
);
