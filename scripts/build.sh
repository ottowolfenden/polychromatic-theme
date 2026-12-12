#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

for arg do
    [[ "$arg" == "colour" ]] && ./colour-theme/src/main.sh
    [[ "$arg" == "file" ]] && ./file-icon-theme/src/main.sh
    [[ "$arg" == "product" ]] && ./product-icon-theme/src/main.sh || true
done