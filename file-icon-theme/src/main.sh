#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

node src/generate-svgs.mjs