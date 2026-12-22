#!/usr/bin/env bash
# Monta e valida o site antes de commitar/dar push.
#   ./build.sh          -> valida e monta o site em _site/
#   ./build.sh --serve  -> faz o mesmo e sobe o servidor local (http://localhost:8000)
# No GitHub, o workflow .github/workflows/pages.yml faz esse mesmo build e publica o _site/.
set -euo pipefail
cd "$(dirname "$0")"

echo "==> Verificando sintaxe dos scripts JS"
for f in src/js/*.js sw.js scripts/*.mjs; do
  node --check "$f"
done

echo "==> Verificando se todos os posts do posts.json existem"
node -e '
const fs = require("fs");
const files = JSON.parse(fs.readFileSync("src/blog/posts.json", "utf8"));
const missing = files.filter((f) => !fs.existsSync("src/blog/" + f));
if (missing.length) { console.error("Posts ausentes:", missing.join(", ")); process.exit(1); }
'

echo "==> Montando o site em _site/"
node scripts/build.mjs

echo "✓ Tudo pronto. Agora é só: git add -A && git commit && git push"

if [[ "${1:-}" == "--serve" ]]; then
  exec python3 scripts/serve.py "${2:-8000}"
fi
