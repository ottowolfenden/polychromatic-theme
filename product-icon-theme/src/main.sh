#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")" || exit

node generator.mjs && printf 'generated product-icon-theme.json\n'
