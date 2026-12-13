import { purposeKeys, mainIconDefs, set } from "../../defs.mjs";

purposeKeys.forEach(k => {
    const dupes = set(
        mainIconDefs
            .filter(d => typeof d.purpose === "object" && k in d.purpose)
            .flatMap(d => d.purpose[k])
            .filter(
                a =>
                    a && mainIconDefs.flatMap(d => d.purpose[k]).filter(b => a == b).length > 1
            )
    );
    if (dupes.length > 0) console.log(`${k}: ${dupes.join(", ")}`);
});
