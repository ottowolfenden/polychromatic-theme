#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

rm -rf dist/svgs
mkdir -p dist/svgs/{dark,light,dark-mono,light-mono}
node src/generate-svgs.mjs
node src/generate-theme.mjs
./src/generate-test-files.sh