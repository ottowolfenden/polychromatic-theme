#!/bin/bash

set -e

npm version "${1:-patch}"
npm run package

git push
git push --tags