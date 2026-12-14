import { purposeKeys, allIconDefs, set, specialPurposes, toJSON } from "../../defs.mjs";

const dupes = purposeKeys.flatMap(purposeKey =>
    set(
        allIconDefs
            .filter(d => typeof d.purpose === "object" && purposeKey in d.purpose)
            .flatMap(d => d.purpose[purposeKey])
            .filter(
                a =>
                    a &&
                    allIconDefs.flatMap(d => d.purpose[purposeKey]).filter(b => a == b)
                        .length > 1
            )
    )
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

const errors = [
    ...dupes.map(d => ["duplicate", d]),
    ...incorrectTypes.map(d => ["incorrect type", d])
];

if (errors.length > 0)
    throw new Error(
        `errors found in icon-defs.json:\n` +
            `${errors.reduce((acc, [type, error]) => acc + `\n\x1b[31m${type}\x1b[0m:\n${toJSON(error)}\n`, "")}`
    );
