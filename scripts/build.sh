#!/bin/bash

set -e

cd "$(dirname "${BASH_SOURCE[0]}")"/..

./product-icon-theme/src/generate.sh
