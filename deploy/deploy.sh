#!/usr/bin/env bash
# Rulează pe VM-ul Ubuntu, din clona repo-ului: ./deploy/deploy.sh
# Copiază aplicația statică în /var/www/pen (nimic de compilat, fără backend).
set -euo pipefail
cd "$(dirname "$0")/.."
git pull --ff-only
sudo mkdir -p /var/www/pen
sudo rsync -a --delete public/ /var/www/pen/
echo "Deploy gata: $(git rev-parse --short HEAD)"
