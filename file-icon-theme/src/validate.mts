import { matchKeys, allIconDefs, set, specialMatches, entriesMap } from "../../defs.mjs";

const dupes = Object.fromEntries(
    matchKeys
        .map(k => [
            k,
            set(
                allIconDefs
                    .filter(d => typeof d.match === "object" && k in d.match)
                    .flatMap(d => d.match[k])
                    .filter(
                        a =>
                            a &&
                            allIconDefs.flatMap(d => d.match[k]).filter(b => a == b).length > 1
                    )
            )
        ])
        .filter(([_, v]) => v && v.length > 0)
);

const incorrectTypes = allIconDefs.filter(
    d =>
        !d.svg ||
        !d.colour ||
        !d.match ||
        (!specialMatches.some(sp => sp == d.match) &&
            (Object.keys(d.match).some(k => !matchKeys.some(pk => pk == k)) ||
                !Object.values(d.match).every(v => Array.isArray(v))))
);

const errors = {
    ...entriesMap(dupes, ([k, v]) => [`duplicate ${k}`, v]),
    ...(incorrectTypes.length > 0 ? { incorrectTypes } : {})
};

if (Object.keys(errors).length > 0)
    throw new Error(
        "errors found in icon-defs.json:\n" +
            Object.entries(errors).reduce(
                (acc, [type, error]) =>
                    acc + `\n\x1b[31m${type}\x1b[0m:\n${JSON.stringify(error, null, 4)}\n`,
                ""
            )
    );
