#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

[[ $# -eq 0 ]] && set -- c f p

for arg in "$@"; do
    case "$arg" in
        colour|c) printf 'building colour theme\n'; (
            cd colour-theme/src &&
            npx --silent tsc &&
            node generator.mjs
        ) ;;

        file|f) printf 'building file icon theme\n'; (
            cd file-icon-theme/src &&
            ./fetch-svgs.sh &&
            npx --silent tsc && {
                node validate.mjs || exit 1
                rm -rf ../dist/svgs ../../assets/previews
                mkdir -p ../dist/svgs/{dark,light,dark-mono,light-mono} ../../assets/previews
                node generate-svgs.mjs
                node generator.mjs
                ./generate-test-files.sh
                node generate-previews.mjs &&
                for f in ../../assets/previews/*.svg; do
                    base="$(basename "${f%.svg}")"
                    magick -density 600 "$f" "../../assets/previews/$base.png" &&
                    printf 'converted previews/%s.svg to previews/%s.png\n' "$base" "$base"
                done
            }
        ) ;;

        product|p) printf 'building product icon theme\n'; (
            cd product-icon-theme/src &&
            npx --silent tsc &&
            ./fetch-fonts.sh &&
            node generator.mjs
        ) ;;

        *) printf 'unknown argument "%s"\n' "$arg" ;;
    esac
done