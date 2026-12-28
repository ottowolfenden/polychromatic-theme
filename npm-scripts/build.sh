#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

for arg do
    case "$arg" in
        colour|c) (
            cd colour-theme/src &&
            npx tsc &&
            node generator.mjs
        ) ;;

        file|f) (
            cd file-icon-theme/src &&
            ./fetch-svgs.sh &&
            npx tsc && {
                node validate.mjs || exit 1
                rm -rf ../dist/svgs
                mkdir -p ../dist/svgs/{dark,light,dark-mono,light-mono}
                node generate-svgs.mjs
                node generator.mjs
                ./generate-test-files.sh
                node generate-preview-svgs.mjs
            }
        ) ;;

        product|p) (
            cd product-icon-theme/src &&
            npx tsc &&
            ./fetch-fonts.sh &&
            node generator.mjs
        ) ;;

        *) printf 'unknown argument "%s"\n' "$arg" ;;
    esac
done