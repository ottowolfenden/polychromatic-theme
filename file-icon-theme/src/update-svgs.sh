#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../dist || exit

mse="https://github.com/ottowolfenden/material-symbols-extended/raw/refs/heads/main"

(curl -fsSL "$mse/NOTICE" -o "../../NOTICE") &
(curl -fsSL "$mse/svg-material-symbols-extended.zip" -o svgs.zip) &

wait

unzip -o svgs.zip && rm -f svgs.zip