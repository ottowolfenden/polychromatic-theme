#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

mkdir -p src/svgs/{base,extended} dist/svgs/{dark,light,dark-mono,light-mono}

mse="https://github.com/ottowolfenden/material-symbols-extended/raw/refs/heads/main"

(curl -fsSL "$mse/svg-material-symbols-extended.zip" -o svgs.zip) &
(curl -fsSL "$mse/NOTICE" -o "../NOTICE") &
(npx degit marella/material-symbols/svg/400/outlined src/svgs/base) &

wait

unzip -qo svgs.zip -d src/tmp
mv -f src/tmp/svgs/* src/tmp

for dir in src/tmp/*; do
    mv "$dir/FILL,opsz@0,24.svg" src/svgs/extended/"$(basename "$dir").svg"
    mv "$dir/FILL,opsz@1,24.svg" src/svgs/extended/"$(basename "$dir")-fill.svg"
done

rm -rf src/tmp svgs.zip