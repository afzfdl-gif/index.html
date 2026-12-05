#!/bin/bash
# Jalankan sekali setelah clone: mengembalikan assets/*.jpg dari assets-b64/
cd "$(dirname "$0")"
mkdir -p assets
for f in assets-b64/*.b64; do base64 -d "$f" > "assets/$(basename "${f%.b64}")"; done
echo "assets restored:"; ls assets/
