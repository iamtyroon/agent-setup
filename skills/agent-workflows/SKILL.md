---
name: agent-workflows
description: Route coding-agent run failures, repeatable agent workflow design, and explicit agent-output evaluations to the relevant specialist. Not for ordinary app debugging, code review, or agent setup.
---

# Agent Workflows

Read the task and the relevant run evidence or workflow definition first. Choose the smallest useful route. If the goal is still materially unclear, ask one focused question: "Are we diagnosing a stuck run, designing a repeatable workflow, or evaluating its results?" Tailor the options to the task. Skip the question when the user is specific or delegates.

| Route | Specialist | When to use |
| --- | --- | --- |
| Troubleshoot a run | `agent-introspection-debugging` | Repeated tool failures, drift, or stalled progress. Capture the last successful step and exact failure; distinguish state, environment, task, and permission issues. Try at most one contained, authorized check based on new evidence, otherwise report the blocker. |
| Prevent a recurring agent mistake | [Repeat-mistake guardrails](references/repeat-mistake-guardrails.md) | Only when asked to prevent recurrence. Prefer a small project check that catches the old behavior over a new global rule. |
| Design a workflow | `intent-driven-development` | Turn vague input or success criteria into observable acceptance checks. |
| Design or review a repeating loop | `loop-design-check` | A repeated workflow needs a verifiable exit, retry and resource limits, and human checkpoints. Add intent-driven-development only if success criteria are unclear. Design/review does not start the loop. |
| Evaluate agent output | `agent-self-evaluation` | An explicit request to assess a run or its output. Compare against the original brief and evidence; do not invent a score or automatic gate. |
| Independent output review | `santa-method` | Only when the user explicitly requests independent reviewers and delegation is available and authorized. Use the same rubric and inputs, keep reviews separate, cap rounds, and stop at a verdict. Without independence, label any local review as such. |

Open only the selected reference above or the specialist's SKILL.md from the current application's installed skills. Use its relevant guidance without automatically running its examples, hooks, or scripts. If absent, use the route's brief above and report the gap if it matters. A blocked permission is not a retry signal. No fallback personas, bypassing restrictions, persistent loops, hook/config changes, or external actions are implied. A passing assessment never grants approval to publish or deploy.

Use Agent Setup for skill/config inventories, Testing for app behavior and model/prompt regression suites, Code Review for diffs, and Project Planning for ordinary feature scope. These routes don't replace T3 handoffs or CodeGraph, and don't load for routine coding.
