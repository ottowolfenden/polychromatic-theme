#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../..
set -e

npm run package

npx @vscode/vsce publish --oidc
npx @vscode/vsce publish --target web --oidc