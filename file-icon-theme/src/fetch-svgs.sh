#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

mkdir -p src/svgs/{base,extended} dist/svgs/{dark,light,dark-mono,light-mono}

tmp=$(mktemp)
mse="https://github.com/ottowolfenden/material-symbols-extended/raw/refs/heads/main"

(curl -fsSL "$mse/svg-material-symbols-extended.zip" -o "$tmp") &
(curl -fsSL "$mse/NOTICE" -o "../NOTICE") &
(
    npx @material-design-icons/scripts download svg \
        --symbols \
        --weight 400 \
        --size 24 \
        --to src/svgs/base
    rm -rf src/svgs/base/{rounded,sharp}
    mv src/svgs/base/outlined/* src/svgs/base
    rmdir src/svgs/base/outlined
) &

wait

unzip -qo "$tmp" -d src/tmp

for dir in src/tmp/svgs/*; do
    mv "$dir/FILL,opsz@0,24.svg" src/svgs/extended/"$(basename "$dir").svg"
    mv "$dir/FILL,opsz@1,24.svg" src/svgs/extended/"$(basename "$dir")-fill.svg"
done

rm -rf src/tmp "$tmp"