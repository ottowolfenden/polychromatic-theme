#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")" || exit

rm -rf test
mkdir -p test

npx --silent tsc && node get-test-names.mjs |
    while read -r file; do touch "test/$file"; done
