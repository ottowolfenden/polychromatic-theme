#!/bin/bash

set -e

npm version "${1:-patch}"

git push
git push --tags