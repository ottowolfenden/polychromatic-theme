#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/..
set -a; source .env; set +a
set -e

git checkout main
git pull origin main

npm version "${1:-patch}"
npm run package

git push origin main
git push origin --tags

source set-pkg-readme.sh
npx ovsx publish -p "$OVSX_TOKEN"
