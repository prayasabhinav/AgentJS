#!/usr/bin/env bash
# Builds taali.tar, a Docker image source for any static host (nginx, access log off).
set -euo pipefail
cd "$(dirname "$0")"
python3 build.py
COPYFILE_DISABLE=1 tar --exclude='._*' --exclude='.DS_Store' -cf taali.tar captain-definition Dockerfile nginx.conf site
echo "taali.tar: $(du -h taali.tar | cut -f1)"
