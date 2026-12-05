#!/bin/bash

set -e

cd "$(dirname "${BASH_SOURCE[0]}")"/..

npx @vscode/vsce publish --oidc
npx @vscode/vsce publish --target web --oidc