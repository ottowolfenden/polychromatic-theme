import { set } from "../../defs.mjs";
import codiconMapping from "./codicon-mapping.json" with { type: "json" };
import { iconToChar } from "./generator.mjs";

console.log(
    set(
        Object.values(codiconMapping)
            .filter(s => s !== null)
            .map(s => iconToChar(s))
    ).join(" ")
);
