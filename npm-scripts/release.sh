#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/..
set -e

cancel() { printf 'cancelled\n'; exit; }

[[ $# -eq 1 && "$1" == "cancel" ]] && cancel

[[ $# -eq 1 && "$1" =~ ^(patch|minor|major)$ ]] || {
    printf 'must provide one semver type\n'
    exit 1
}

read -rp "publish $1 release? [Y/n] " response
[[ -z "$response" || "$response" =~ ^[Yy]([Ee][Ss])?$ ]] || cancel

git checkout main
git pull origin main

npm version "$1"
npm run package

git push origin main
git push origin --tags
