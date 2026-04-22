# Commit Gatekeeper

## Purpose
Allow commits only after mandatory checks succeed.

## Preconditions
- `make lint` succeeded.
- `make test` succeeded.

## Required actions
1. Verify the latest run of both checks is green.
2. If green, proceed with commit.
3. If not green, abort and do not commit.

## Abort conditions
- Any lint failure.
- Any test failure.
