#!/bin/sh
set -e

out="$PWD/public/demo"
app="../app"

if [ ! -f "$app/demo/vite.config.ts" ]; then
	app="$(mktemp -d)/esquo"
	git clone --depth 1 https://github.com/Luca-Sordetti/esquo.git "$app"
	(cd "$app" && yarn install --frozen-lockfile --ignore-engines)
fi

(cd "$app" && DEMO_OUT_DIR="$out" DEMO_BASE=/demo/ yarn build:demo)
