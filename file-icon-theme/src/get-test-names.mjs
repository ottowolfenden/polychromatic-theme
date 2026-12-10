import defs from "./icon-defs.json" with { type: "json" };

defs.flatMap(d => [
    ...(d.purpose.fileNames ?? []),
    ...(d.purpose.fileExtensions ?? []).map(ext => `test.${ext}`)
]).forEach(a => console.log(a));
