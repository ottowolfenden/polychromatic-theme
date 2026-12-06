#!/bin/bash

set -e

cd "$(dirname "${BASH_SOURCE[0]}")"/..

for arg do
    [[ "$arg" == "file" ]] && ./file-icon-theme/src/main.sh
    [[ "$arg" == "product" ]] && ./product-icon-theme/src/main.sh
done