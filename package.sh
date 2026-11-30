#!/bin/bash

set -e

cd "$(dirname "${BASH_SOURCE[0]}")"

./product-icon-theme/generate.sh

oldvsixs=(polychromatic-theme-*.vsix)
readme="README.md"
oldreadme=$(mktemp)

cp "$readme" "$oldreadme"

restore() { cp "$oldreadme" "$readme"; rm -f "$oldreadme"; }

trap restore EXIT

sed -i '/<!-- begin githubonly -->/a <!--' "$readme"
sed -i '/<!-- end githubonly -->/i -->' "$readme"

vsce package

[[ $(wc -l polychromatic-theme-*.vsix | wc -l) != 1 ]] && 
    rm -f "${oldvsixs[@]}"
