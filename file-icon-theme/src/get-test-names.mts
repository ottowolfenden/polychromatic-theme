import defsJson from "./icon-defs.json" with { type: "json" };

const defs = defsJson as IconDef[];

defs.flatMap(d => [
    ...(d.purpose.fileNames ?? []),
    ...(d.purpose.fileExtensions ?? []).map(ext => `test.${ext}`)
]).forEach(a => console.log(a));
