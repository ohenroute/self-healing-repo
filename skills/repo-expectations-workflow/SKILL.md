# Repository Expectations Workflow

## Purpose
Single workflow that enforces all repository expectations from `.codex/AGENTS.md`.

## Workflow
1. Use `Repo Preflight Checks` before commit flow.
2. Use `Minor Auto Fixes` for tiny obvious issues without asking for validation.
3. After any change, run `Change Validation Loop`.
4. Use `Commit Gatekeeper` to allow or block commit.

## Canonical commands
- `make lint`
- `make test`

## Source of truth
- `.codex/AGENTS.md`
