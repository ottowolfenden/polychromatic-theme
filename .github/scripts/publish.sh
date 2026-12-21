#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../..
set -e

source set-pkg-readme.sh

npx @vscode/vsce publish --oidc
npx @vscode/vsce publish --target web --oidc
