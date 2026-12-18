import { allIconDefs } from "../../defs.mjs";

allIconDefs
    .flatMap(d => [
        ...(d.match.fileNames ?? []),
        ...(d.match.fileExtensions ?? []).map(ext => `test.${ext}`)
    ])
    .forEach(a => console.log(a));
