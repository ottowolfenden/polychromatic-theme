import defsJson from "./icon-defs.json" with { type: "json" };
const defs = defsJson;
defs.flatMap(d => [
    ...(d.purpose.fileNames ?? []),
    ...(d.purpose.fileExtensions ?? []).map(ext => `test.${ext}`)
]).forEach(a => console.log(a));
