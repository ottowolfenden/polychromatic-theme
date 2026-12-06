#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/../dist || exit

curl -fsSL "https://github.com/ottowolfenden/material-symbols-extended/raw/refs/heads/main/NOTICE" -o "../../NOTICE"
