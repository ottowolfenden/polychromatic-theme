import defs from "./icon-defs.json" with { type: "json" };
const set = (arr) => [...new Set(arr)];
["fileExtensions", "languageIds", "fileNames"].forEach(k => {
    const dupes = set(defs
        .filter(d => typeof d.purpose === "object" && k in d.purpose)
        .flatMap(d => d.purpose[k])
        .filter(a => a &&
        defs.flatMap(d => d.purpose[k]).filter(b => a == b).length > 1));
    if (dupes.length > 0)
        console.log(`${k}: ${dupes.join(", ")}`);
});
