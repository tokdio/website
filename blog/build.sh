#!/bin/sh
# Renders every blog/src/*.md into blog/<slug>/index.html with pandoc.
# The generated pages are committed: GitHub Pages serves this repository as is.
# After adding a post, also add its entry to blog/index.html.
set -eu

cd "$(dirname "$0")"

for source in src/*.md; do
  slug=$(basename "$source" .md)
  mkdir -p "$slug"
  pandoc "$source" \
    --from gfm+yaml_metadata_block \
    --to html5 \
    --template src/post.template.html \
    --wrap=preserve \
    --output "$slug/index.html"
  echo "built blog/$slug/index.html"
done
