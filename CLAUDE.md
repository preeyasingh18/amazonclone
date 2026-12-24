# Project instructions

## Prompt logging (always do this)

Every time the user gives a prompt in this project, append a new entry to `PROMPT_LOG.md` in the project root (`C:\Amazonclone\PROMPT_LOG.md`), before or after completing the task. This applies to every prompt, including small questions.

- Append only. Never overwrite, rewrite or reorder earlier entries.
- Read the end of the file first to find the last entry number, then use the next one.
- Get the real date and time from the shell; do not guess it.

Each entry uses this format:

```markdown
---

## Entry #N — YYYY-MM-DD HH:MM IST

**Prompt:**

> The user's exact prompt, copied verbatim.

**Summary:** 1–2 lines on what was done and which files were created or edited.

**Status:** Completed / Needs testing / Error fixed / etc.
```
