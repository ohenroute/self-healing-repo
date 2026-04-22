# Repo Preflight Checks

## Purpose
Ensure repository quality gates are run before any commit.

## When to use
- Any task that may lead to a commit.
- Before preparing a final commit.

## Required actions
1. Run `make lint`.
2. Run `make test`.
3. Record pass/fail for both commands.

## Output expectations
- If both pass: report readiness for commit.
- If any fail: stop commit flow and surface actionable errors.
