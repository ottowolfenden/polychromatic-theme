#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

./file-icon-theme/src/fetch-svgs.sh "$@"
./product-icon-theme/src/fetch-fonts.sh