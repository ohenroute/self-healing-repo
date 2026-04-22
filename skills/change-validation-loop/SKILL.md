# Change Validation Loop

## Purpose
Re-validate the repository after any code change.

## Trigger
- At least one file has changed.

## Required actions
1. Run `make lint`.
2. Run `make test`.
3. If both pass, mark validation successful.
4. If either fails, abort commit attempt and report the failure.

## Notes
- This loop is mandatory after edits.
- Prefer concise failure summaries with the exact failing command.
