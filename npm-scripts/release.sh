#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/..
set -e

[[ $# -eq 1 && "$1" == "patch" || "$1" == "minor" || "$1" == "major" ]] || {
    printf 'must provide one semver type\n'
    exit 1
}

read -rp 'publish new release? [Y/n] ' response
[[ -z "$response" || "$response" =~ ^[Yy]([Ee][Ss])?$ ]] || {
    printf 'cancelled\n'
    exit 0
}

git checkout main
git pull origin main

npm version "$1"
npm run package

git push origin main
git push origin --tags
