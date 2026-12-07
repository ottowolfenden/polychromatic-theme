#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

mkdir -p src/svgs

tmp=$(mktemp)
mse="https://github.com/ottowolfenden/material-symbols-extended/raw/refs/heads/main"

(
    curl -fsSL "$mse/svg-material-symbols-extended.zip" -o "$tmp"
    printf 'fetched material symbols extended svgs\n'    
) &
(
    curl -fsSL "$mse/NOTICE" -o "../NOTICE"
    printf 'fetched notice file\n'
) &
[[ "$1" == "--fetch-base" ]] &&
    (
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