# Turn repeat mistakes into guardrails

Use only when the user asks to stop a recurring agent mistake, or requests a retrospective about preventing it. A correction by itself is not permission to change global instructions, hooks, CI, memory, or tooling.

1. **Name the smallest recurring failure.** Use evidence the user supplied or in-scope project history. Separate a repeated mechanical failure (for example, a reinstall overwriting user preferences) from a subjective preference or a one-time misunderstanding. If only one example is known, say so.
2. **Prefer an enforceable local fix.** Use the smallest existing seam: remove the misleading path, encode the invariant in types or a boundary, or add a focused linter rule or test using the project's current tools. Choose a short project note only where judgment cannot be encoded reliably. Don't redesign a module, churn CI, or add a dependency to avoid writing one useful assertion.
3. **Show the check catches the old behavior.** If implementation is in scope, use a disposable fixture to demonstrate it rejects the prior mistake and accepts the intended case; run an adjacent legitimate case to catch over-enforcement. For advice-only requests, state what would be checked without changing files.
4. **Report what we know.** Name the failure class, the chosen guardrail, the evidence, and any approvals or checks still needed. Keep project decisions in existing project docs where appropriate. Don't read private transcripts, install hooks, or start a loop.

Adapted from Lauren Tan's [Correct](https://github.com/cursor/plugins/blob/21fd23b108e61ccfbc99f48a07a3168dbec8e052/pstack/skills/correct/SKILL.md) and Matt Pocock's [Retro](https://github.com/mattpocock/skills/blob/61703f8f71d668e40369940cc95e0d758d02e67b/skills/engineering/retro/SKILL.md).
