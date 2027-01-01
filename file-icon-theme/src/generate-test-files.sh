#!/usr/bin/env bash

cd "$(dirname "${BASH_SOURCE[0]}")" || exit
npx tsc || exit

rm -rf test
mkdir -p test

npx tsx get-test-names.mts |
    while read -r file; do touch "test/$file"; done
