import { mainIconDefs } from "../../defs.mjs";

mainIconDefs
    .flatMap(d => [
        ...(d.purpose.fileNames ?? []),
        ...(d.purpose.fileExtensions ?? []).map(ext => `test.${ext}`)
    ])
    .forEach(a => console.log(a));
