#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../dist || exit

fonts=(material-symbols-extended-24px.ttf material-symbols-extended-24px-fill.ttf)
msegithub="https://raw.githubusercontent.com/ottowolfenden/material-symbols-extended/refs/heads/main/"
json="ligature-codepoints.json"

(cd ../src && npx --silent tsc)

curl -fsSL "$msegithub/$json" -o "../src/$json" &&
printf 'fetched %s\n' "$json"

for font in "${fonts[@]}"; do
    (
        curl -fsSL "$msegithub/fonts/$font" -o "$font" &&
        printf 'fetched %s\n' "$font"
    ) &
done

wait

for font in "${fonts[@]}"; do
    fonttools subset "$font" \
        --output-file="${font%.*}.woff2" \
        --unicodes="$(cd ../src && node get-used-codepoints.mjs)" \
        --flavor=woff2 \
        --no-layout-closure &&
    printf 'subsetted %s\n' "$font"
done

rm -f "${fonts[@]}"