#!/usr/bin/env bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit
shopt -s nullglob

mkdir -p src/svgs

tmp=$(mktemp)
mse="https://github.com/ottowolfenden/material-symbols-extended-legacy/raw/refs/heads/main"
basesvgs=(src/svgs/[!_]*.svg)

(
    curl -fsSL "$mse/svg-material-symbols-extended.zip" -o "$tmp"
    printf 'fetched material symbols extended svgs\n'    
) &
(
    curl -fsSL "$mse/NOTICE" -o "../NOTICE"
    printf 'fetched notice file\n'
) &
[[ ${#basesvgs[@]} -eq 0 ]] &&
    (
        # TODO: make this much faster by stopping when 
        #       detecting a log with rounded, or find
        #       another way to fetch base icons
        npx @material-design-icons/scripts download svg \
            --symbols \
            --weight 400 \
            --size 24 \
            --to src/svgs
        rm -rf src/svgs/{rounded,sharp}
        mv src/svgs/outlined/* src/svgs/
        rmdir src/svgs/outlined
    ) &

wait

unzip -qo "$tmp" -d src/tmp

for dir in src/tmp/svgs/*; do
    mv "$dir/FILL,opsz@0,24.svg" src/svgs/_"$(basename "$dir").svg"
    mv "$dir/FILL,opsz@1,24.svg" src/svgs/_"$(basename "$dir")-fill.svg"
done

rm -rf src/tmp "$tmp"