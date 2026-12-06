#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")" || exit

dir="/tmp/polychromatic-theme-testing/folder"
mkdir -p "$dir"

jq -r \
    '.fileNames[], (.fileExtensions[] | "test." + .)' \
    test-files.json |
while read -r file; do touch "$dir/$file"; done
