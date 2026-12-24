#!/bin/bash
# Cloud sessions start on a fresh machine with none of the project's Python
# packages. Without NLTK and its data, extract_claims.py still runs but quietly
# uses a cruder sentence splitter, and the frozen v4 output changes.
# Local sessions are left alone: your own Python setup is yours to manage.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0

pip install -q --disable-pip-version-check --root-user-action=ignore -r requirements.txt >/dev/null 2>&1 \
  || echo "GreenBERT setup: pip install failed; run 'pip install -r requirements.txt' and read the error."

NLTK_ALLOW_PROXIED_URLOPEN=1 python3 - <<'PY' 2>/dev/null
import nltk
ok = all(nltk.download(r, quiet=True) for r in ("punkt", "punkt_tab", "averaged_perceptron_tagger_eng"))
print("GreenBERT setup: packages and NLTK data ready." if ok else
      "GreenBERT setup: NLTK data download FAILED. Do not trust extract_claims.py output until 'python3 -m pytest tests -q' passes.")
PY
exit 0
