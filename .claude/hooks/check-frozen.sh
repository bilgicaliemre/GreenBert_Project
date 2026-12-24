#!/bin/bash
# Runs after Claude edits a file. If the file is the frozen rule engine, re-run
# the freeze test and tell Claude at once when the output has moved.
file=$(python3 -c 'import json,sys; print(json.load(sys.stdin).get("tool_input",{}).get("file_path",""))' 2>/dev/null)
case "$file" in
  *extract_claims.py) ;;
  *) exit 0 ;;
esac
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
if ! out=$(python3 -W ignore -m pytest tests/test_engine_frozen.py -q 2>&1); then
  {
    echo "Rule Engine v4 is frozen (design_decisions.md #24, NOTE 15) and this edit changed its output:"
    echo "$out" | tail -15
    echo "Revert the change, or stop and ask Ali before going further."
  } >&2
  exit 2
fi
exit 0
