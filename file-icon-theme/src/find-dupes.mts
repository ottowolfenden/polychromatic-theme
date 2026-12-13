import defs from "./icon-defs.json" with { type: "json" };

type Purpose = Record<"fileExtensions" | "languageIds" | "fileNames", string[]>;

const set = (arr: Iterable<unknown>) => [...new Set(arr)];

(["fileExtensions", "languageIds", "fileNames"] as const).forEach(k => {
    const dupes = set(
        defs
            .filter(d => typeof d.purpose === "object" && k in d.purpose)
            .flatMap(d => (d.purpose as Purpose)[k])
            .filter(
                a =>
                    a &&
                    defs.flatMap(d => (d.purpose as Purpose)[k]).filter(b => a == b).length > 1
            )
    );
    if (dupes.length > 0) console.log(`${k}: ${dupes.join(", ")}`);
});
