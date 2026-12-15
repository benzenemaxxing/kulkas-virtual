#!/bin/sh
cd "$(dirname "$0")/app/src/main/assets" || exit 1
python3 -m http.server 8080
