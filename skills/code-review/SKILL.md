---
name: code-review
description: Review a code change for bugs and regressions, diagnose maintainability or performance problems, or make a requested behavior-preserving refactor. Use for PRs, diffs, and existing modules; not for feature planning or test-only requests.
---

# Code Review

Use `error-handling` only when reviewing a failure path, and `plankton-code-quality` for an explicit lint or formatting review. Both are on demand; do not install or enable hooks. Use `posture-assessment` when the user explicitly requests a defensive posture review, without running exploits or probing unauthorized targets.

Read the relevant project instructions, diff, connected code, callers, and existing tests before deciding what work to do. Honor an explicit review workflow or specialist. Keep unrelated working changes intact.

## Choose the route

- **Review a change (read-only).** Prioritize correctness and data loss. Trace changed values through connected callers, check failure paths and tests for risky branches, and judge workload against documented scale. Flag avoidable complexity only when it creates a concrete maintenance cost. Respect deliberate shortcuts within their stated limits. Label unmeasured performance as an estimate; do not imply timings were benchmarked. Trace changed behavior and concrete cases; check regressions, callers, edge cases and missing tests. Report verified findings in impact order, with file and line, trigger, consequence, and the smallest credible fix. If there are none, say so and name the remaining validation gap. Don't edit files, publish comments, or commit.
- **Diagnose existing code (read-only).** Identify the concrete friction and the smallest useful cleanup. Ground performance claims in a measurable or clearly traced problem. For a structural check use `codehealth-mcp` only if CodeScene is already connected and approved for the scoped files; otherwise inspect locally. Don't configure it or report a score you didn't obtain.
- **Refactor (only if requested).** Define behavior to preserve, check callers and the existing test baseline, then make the smallest in-scope change. Use `testing` for scoped before-and-after verification with the same checks. If there is no useful coverage, add a narrow characterization test where authorized or state what remains unproven. Don't silently include bug fixes, redesigns, dependency changes, or public API changes. No commit, push, or deploy unless separately requested.

## Clarify only actual ambiguity

An explicit PR review, diagnosis, or refactor needs no menu. For requests like "check this code," inspect the named target or available diff read-only first. If the request still leaves materially different work open, ask one focused question with 2-4 choices specific to what you saw, and allow a free-form answer. Use the host's picker if available, numbered choices otherwise. A broad choice may need one follow-up about the specific path or outcome. Don't ask about settled details or a choice the user delegated. Never assume permission to edit from a vague prompt.

Use `project-planning` for scope or architectural choices before a change, and `testing` for test-only work. Don't expand ordinary review into an unrelated audit or an exploratory external scan.
