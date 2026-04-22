#!/usr/bin/env bash
set -uo pipefail

# Change Validation Loop — lint & test, auto-heal via codex on failure, then commit.

echo "=== Running make lint ==="
LINT_OUT=$(make lint 2>&1); LINT_RC=$?

echo "=== Running make test ==="
TEST_OUT=$(make test 2>&1); TEST_RC=$?

if [[ $LINT_RC -ne 0 || $TEST_RC -ne 0 ]]; then
  ERRORS=""
  [[ $LINT_RC -ne 0 ]] && ERRORS+="--- LINT ERRORS ---"$'\n'"${LINT_OUT}"$'\n\n'
  [[ $TEST_RC -ne 0 ]] && ERRORS+="--- TEST ERRORS ---"$'\n'"${TEST_OUT}"$'\n'

  echo ""
  echo "ERRORS FOUND"
  echo ""
  echo "$ERRORS"
  echo ""
  echo "=== Invoking codex to auto-heal ==="
  codex exec -s workspace-write "Use \$change-validation-loop to run make lint and make test, apply only minor fixes automatically, rerun checks after changes, and abort on any error. Here are the current errors:"$'\n\n'"${ERRORS}"

  # Re-check after codex auto-heal
  echo "=== Re-running make lint ==="
  LINT_OUT=$(make lint 2>&1); LINT_RC=$?
  echo "=== Re-running make test ==="
  TEST_OUT=$(make test 2>&1); TEST_RC=$?

  if [[ $LINT_RC -ne 0 || $TEST_RC -ne 0 ]]; then
    echo ""
    echo "ERRORS FOUND"
    echo ""
    [[ $LINT_RC -ne 0 ]] && echo "--- LINT ERRORS ---"$'\n'"${LINT_OUT}"$'\n'
    [[ $TEST_RC -ne 0 ]] && echo "--- TEST ERRORS ---"$'\n'"${TEST_OUT}"$'\n'
    exit 1
  fi
fi

echo ""
echo "All checks passed."
echo ""
git status --short
echo ""
read -rp "Enter commit message: " COMMIT_MSG

if [[ -z "$COMMIT_MSG" ]]; then
  echo "Aborting: empty commit message."
  exit 1
fi

git add -A
git commit -m "$COMMIT_MSG"
echo "Committed successfully."
