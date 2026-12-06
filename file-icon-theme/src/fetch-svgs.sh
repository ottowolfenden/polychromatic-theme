#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

mse="https://github.com/ottowolfenden/material-symbols-extended/raw/refs/heads/main"

(curl -fsSL "$mse/svg-material-symbols-extended.zip" -o svgs.zip) &
(curl -fsSL "$mse/NOTICE" -o "../NOTICE") &

wait

unzip -qo svgs.zip -d src
rm -f svgs.zip src/svgs/**/*48.svg

for dir in src/svgs/*/; do
    mv "$dir/FILL,opsz@0,24.svg" "$dir.svg"
    mv "$dir/FILL,opsz@1,24.svg" "$dir.fill.svg"
done

rm -rf src/svgs/*/ 2>/dev/null

mkdir -p dist/svgs/{dark,light,dark-mono,light-mono}