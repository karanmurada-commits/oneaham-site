#!/bin/bash
# Build the React site, flatten it into the repo root, inject crawlable text, then generate journal/journey pages.
set -e
SRC=$(cd "$(dirname "$0")" && pwd); REPO=$(cd "$SRC/.." && pwd); WEB=${WEB:-$SRC}
cd "$WEB"
node "$SRC/prerender.mjs" >/dev/null 2>&1
npx vite build --mode site >/dev/null
python3 "$SRC/inject.py" site/index.html >/dev/null
rm -rf /tmp/flat && cp -r site /tmp/flat && cd /tmp/flat
mv img/* . && rmdir img && mv assets/* . && rmdir assets && rm -f *.woff
sed -i 's#"img/\([a-z-]*\.webp\)#"/\1#g' *.js
sed -i 's#/assets/#/#g; s#/img/\([a-z-]*\.webp\)#/\1#g' index.html *.css
python3 - <<'PY'
import re,glob
f=glob.glob('/tmp/flat/*.css')[0];c=open(f).read()
open(f,'w').write(re.sub(r',\s*url\(/[^)]*\.woff\) format\("woff"\)','',c))
PY
cd "$REPO" && rm -f index-*.js index-*.css
for f in /tmp/flat/*; do b=$(basename "$f"); case "$b" in hero.webp|kedarnath.webp|matrimandir.webp|rishikesh.webp|thiksey.webp|kumaon.webp|auroville.webp) ;; *) cp -r "$f" "$REPO/";; esac; done
cp /tmp/flat/.nojekyll "$REPO/" 2>/dev/null || true
cd "$SRC/journal" && node export-data.mjs 2>/dev/null && cd "$REPO" && python3 "$SRC/journal/build.py"
