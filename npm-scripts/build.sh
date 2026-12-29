#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

[[ $# -eq 0 ]] && set -- c f p
[[ $# -eq 1  && $1 == "cancel" ]] && { printf 'cancelled\n'; exit; }

for arg in "$@"; do
    case "$arg" in
        colour|c) printf 'building colour theme\n'; (
            cd colour-theme/src &&
            rm -rf ../dist &&
            mkdir -p ../dist &&
            npx --silent tsc &&
            node generator.mjs
        ) ;;

        file|f) printf 'building file icon theme\n'; (
            cd file-icon-theme/src &&
            rm -rf ../dist ../../assets/previews &&
            mkdir -p ../dist/svgs/{dark,light,dark-mono,light-mono} ../../assets/previews &&
            ./fetch-svgs.sh &&
            npx --silent tsc &&
            node validate.mjs &&
            node generate-svgs.mjs &&
            node generator.mjs &&
            node generate-previews.mjs
        ) ;;

        product|p) printf 'building product icon theme\n'; (
            cd product-icon-theme/src &&
            rm -rf ../dist &&
            mkdir -p ../dist &&
            npx --silent tsc &&
            ./fetch-fonts.sh &&
            node generator.mjs
        ) ;;

        *) printf 'unknown argument "%s"\n' "$arg" ;;
    esac
done