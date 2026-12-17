---
name: plankton-code-quality
description: 'Review formatting and lint quality on demand or explain Plankton''s tradeoffs; no hooks or automatic subprocess fixes.'
---

# Plankton Code Quality

Run only existing, authorized project format-check, lint and typecheck commands. Start with the changed files if supported. Separate formatter noise from defects; never weaken a rule just to make the checks pass. For a scoped quality pass, distinguish formatting changes, lint defects, and type failures. Rerun the affected check after a fix and flag unrelated pre-existing failures separately. Report specific violations and commands; make edits only when within scope. Full Plankton can autoformat on each write, run linters, spawn model subprocesses, and restrict tooling. This portable adaptation does none of those automatically. Do not install or enable its hooks, linters or subprocesses from this skill.
