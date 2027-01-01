#!/usr/bin/env bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../..
set -e

source set-pkg-readme.sh

npx @vscode/vsce package
npx @vscode/vsce package --target web

npx @vscode/vsce publish --oidc
npx @vscode/vsce publish --oidc --target web

npx ovsx publish --trusted-publishing
npx ovsx publish --trusted-publishing --target web
