#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../dist || exit

fonts=(material-symbols-extended-24px.ttf material-symbols-extended-24px-fill.ttf)
api="https://raw.githubusercontent.com/ottowolfenden/material-symbols-extended/refs/heads/main/fonts"

for font in "${fonts[@]}"; do
    (
        curl -fsSL "$api/$font" -o "$font" &&
        fonttools subset "$font" \
            --output-file="${font%.*}.woff2" \
            --unicodes="$(node ../src/get-used-codepoints.mjs)" \
            --flavor=woff2 \
            --no-layout-closure &&
        rm -f "$font" &&
        printf 'fetched and subsetted %s\n' "$font"
    ) &
done

wait

node ../src/generator.mjs && printf 'generated product-icon-theme.json\n'
