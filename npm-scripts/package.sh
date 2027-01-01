#!/usr/bin/env bash

cd "$(dirname "${BASH_SOURCE[0]}")"/..
set -e

source set-pkg-readme.sh

oldvsixs=(polychromatic-theme-*.vsix)

npx @vscode/vsce package
npx @vscode/vsce package --target web

[[ $(ls polychromatic-theme-*.vsix | wc -l) == 2 ]] ||
    rm -f "${oldvsixs[@]}"
