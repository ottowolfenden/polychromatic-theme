#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

for arg do
    [[ "$arg" == "colour" ]] && (
        cd colour-theme/src &&
        npx tsc &&
        node generator.mjs
    )
    [[ "$arg" == "file" ]] && (
        cd file-icon-theme/src &&
        ./fetch-svgs.sh &&
        npx tsc && {
            node validate.mjs || exit 1
            rm -rf ../dist/svgs
            mkdir -p ../dist/svgs/{dark,light,dark-mono,light-mono}
            node generate-svgs.mjs
            node generator.mjs
            ./generate-test-files.sh
        }
    )
    [[ "$arg" == "product" ]] && (
        cd product-icon-theme/src &&
        ./fetch-fonts.sh &&
        npx tsc &&
        node generator.mjs
    ) || true
done