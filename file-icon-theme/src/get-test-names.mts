import { allIconDefs } from "../../defs.mjs";

allIconDefs
    .flatMap(d => [
        ...(d.purpose.fileNames ?? []),
        ...(d.purpose.fileExtensions ?? []).map(ext => `test.${ext}`)
    ])
    .forEach(a => console.log(a));
