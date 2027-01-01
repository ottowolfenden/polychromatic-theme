#!/usr/bin/env bash

cd "$(dirname "${BASH_SOURCE[0]}")"
set -e

tmp=$(mktemp)

cp README.md "$tmp"

restore() { cp "$tmp" README.md; rm -f "$tmp"; }

trap restore EXIT

sed -i '/<!-- begin githubonly -->/a <!--' README.md
sed -i '/<!-- end githubonly -->/i -->' README.md
