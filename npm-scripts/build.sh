#!/usr/bin/env bash

set -e
cd "$(dirname "${BASH_SOURCE[0]}")"/..
npx tsc || exit

[[ $# -eq 0 ]] && set -- c f p
[[ $# -eq 1  && $1 == "cancel" ]] && { printf 'cancelled\n'; exit; }

for arg in "$@"; do
    case "$arg" in
        colour|c) printf 'building colour theme\n'; (
            cd colour-theme/src
            rm -rf ../dist
            mkdir -p ../dist
            npx tsx generator.mts
        ) ;;

        file|f) printf 'building file icon theme\n'; (
            cd file-icon-theme/src
            rm -rf ../dist ../../assets/previews
            mkdir -p ../dist/svgs/{dark,light,dark-mono,light-mono} ../../assets/previews
            ./fetch-svgs.sh
            npx tsx validate.mts
            npx tsx generate-svgs.mts
            npx tsx generator.mts
            npx tsx generate-previews.mts
        ) ;;

        product|p) printf 'building product icon theme\n'; (
            cd product-icon-theme/src
            rm -rf ../dist
            mkdir -p ../dist
            ./fetch-fonts.sh
            npx tsx generator.mts
        ) ;;

        *) printf 'unknown argument "%s"\n' "$arg" ;;
    esac
done