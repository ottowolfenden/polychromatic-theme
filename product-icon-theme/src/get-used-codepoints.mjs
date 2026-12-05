import codiconMaterialSymbols from "../codicon-material-symbols.json" with { type: "json" };

console.log(
    [
        ...new Set(
            Object.values(codiconMaterialSymbols).reduce(
                (acc, s) =>
                    s === null
                        ? acc
                        : [...acc, s.replace("\\", "U+").replace("fill", "").toUpperCase()],
                ""
            )
        )
    ].join(" ")
);
