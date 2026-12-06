#!/bin/bash

set -e

git checkout main
git pull origin main

npm version "${1:-patch}"
npm run package

git push origin main
git push origin --tags