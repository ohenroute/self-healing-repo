# Repository Skills

This folder contains repo-local skills derived from `.codex/AGENTS.md`.

## Skills
- `repo-preflight-checks`: run mandatory checks before commit.
- `minor-auto-fixes`: apply tiny obvious fixes without user validation.
- `change-validation-loop`: rerun lint and tests after changes.
- `commit-gatekeeper`: commit only when checks are green.
- `repo-expectations-workflow`: orchestration skill combining all steps.

## Commands enforced
- `make lint`
- `make test`
