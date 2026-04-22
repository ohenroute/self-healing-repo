---
name: change-validation-loop
description: Enforce a strict pre-commit validation loop for code edits. Use when a task changes files and should run `make lint` and `make test` before commit, auto-apply only tiny low-risk fixes without extra approval, rerun checks after any edits, commit only after successful checks, and abort on validation errors.
---

# Change Validation Loop

Follow this loop whenever code changes are expected to end in a commit.

## Required Flow

1. Run `make lint`.
2. Run `make test`.
3. If both commands pass and no additional edits are needed, continue to commit.
4. If either command fails, check whether the fix is minor and low risk (for example: typo, missing import, tiny one-line correction, or minimal formatting fix).
5. Apply minor fixes without asking for validation.
6. If files changed, rerun `make lint` and `make test`.
7. Commit only when both commands pass after the latest changes.
8. If any command fails and is not a minor safe fix, abort and report the error.

## Guardrails

- Keep auto-fixes minimal, localized, and low risk.
- Do not perform broad refactors in this loop.
- Do not commit when `make lint` or `make test` fails.
- On abort, report the failing command and key error output.

## Commit Behavior

- Commit only files related to the requested change.
- Use a concise commit message reflecting the applied fix.
