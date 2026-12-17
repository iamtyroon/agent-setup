---
name: testing
description: Plan or run focused tests, reproduce a regression, verify a user journey, compare AI behavior, or check release readiness. Ask for direction only when the testing goal is unclear.
---

# Testing

First identify what must be true, the surface to check, and whether the user wants checks run, permanent tests added, or a plan only. Inspect existing project instructions, test commands and fixtures, changed files, and any reported symptoms. Use the existing stack; do not add dependencies or edit CI merely to test.

## Ask when the answer changes the work

If the brief is vague, ask one question with 2-4 choices that fit the project and accept a free-form answer. Use a picker if available, numbered options otherwise. Example: "What do you want to verify: a specific fix, a user flow, AI outputs, or readiness to ship?" Do not ask if the target and desired outcome are already clear, or the user delegates the choice.

If they pick a broad area, ask one operational follow-up. For "user flow", ask which journey and what successful completion looks like. For "AI", ask whether the goal is different model/prompt results or unintended regressions in app code; ask for the baseline only if you cannot find it locally. Stop asking once you can act. Readily available checks, requirements and fixtures should not become questions for the user.

## Route by the thing to prove

| Goal | Start here |
|---|---|
| Create or refresh a reusable project verification map | [Verification maps](references/verification-maps.md); read a matching existing card for ordinary checks, but don't create one unasked |
| Diagnose a hard-to-reproduce, recurring, or unexplained app bug | [Hard-bug diagnosis](references/hard-bug-diagnosis.md); ordinary regressions only |
| Verify a fix, check build readiness, or write a test first | [Change verification](references/change.md) |
| Check a rendered page, trace a state bug, or cover a complete web/desktop journey | [User journeys](references/journey.md) |
| Evaluate model, agent or prompt behavior, or regression-test AI-written app code | [AI and regression](references/ai.md) |
| Measure a baseline, compare implementation variants, or optimize performance, reliability, context, or cost | `benchmark-optimization-loop`; only for an explicit measurement or optimization goal |

For an explicit production-readiness audit, use `production-audit` to supplement the relevant checks. Do not load it for routine verification.

Use one route first and only the specialist it calls for. Load an installed specialist by name or read its installed skill instructions if a native invocation is unavailable. Keep existing skills callable; do not replace their public names. When invoked from another skill, report evidence back without re-entering that skill.

## Run and report

Start with the smallest test that can disprove the claim; broaden only where risk or scope warrants it. A request to test does not authorize changing product code, deploying, or performing external writes. Use local, disposable, mocked, or explicitly authorized test environments; do not make real purchases, contact people, modify production data or run offensive security testing. Keep sensitive production data out of fixtures and reports. Report what ran, pass/fail with evidence, skipped checks, and unresolved gaps. A blocked or flaky check is not a pass.
