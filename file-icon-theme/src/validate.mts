import {
    purposeKeys,
    allIconDefs,
    set,
    specialPurposes,
    toJSON,
    entriesMap
} from "../../defs.mjs";

const dupes = Object.fromEntries(
    purposeKeys
        .map(k => [
            k,
            set(
                allIconDefs
                    .filter(d => typeof d.purpose === "object" && k in d.purpose)
                    .flatMap(d => d.purpose[k])
                    .filter(
                        a =>
                            a &&
                            allIconDefs.flatMap(d => d.purpose[k]).filter(b => a == b).length >
                                1
                    )
            )
        ])
        .filter(([_, v]) => v && v.length > 0)
);

const incorrectTypes = allIconDefs.filter(
    d =>
        !d.svg ||
        !d.colour ||
        !d.purpose ||
        (!specialPurposes.some(sp => sp == d.purpose) &&
            (Object.keys(d.purpose).some(k => !purposeKeys.some(pk => pk == k)) ||
                !Object.values(d.purpose).every(v => Array.isArray(v))))
);

const errors = {
    ...entriesMap(dupes, ([k, v]) => [`duplicate ${k}`, v]),
    ...(incorrectTypes.length > 0 ? { incorrectTypes } : {})
};

if (Object.keys(errors).length > 0)
    throw new Error(
        "errors found in icon-defs.json:\n" +
            Object.entries(errors).reduce(
                (acc, [type, error]) => acc + `\n\x1b[31m${type}\x1b[0m:\n${toJSON(error)}\n`,
                ""
            )
    );
