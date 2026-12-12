#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")" || exit

mkdir -p ../dist

node generate.mjs