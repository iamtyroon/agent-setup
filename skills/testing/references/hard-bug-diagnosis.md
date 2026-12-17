# Hard-bug diagnosis

Use for an ordinary application defect or regression that is intermittent, difficult to reproduce, or survived the obvious fix. For a stuck coding-agent run, use Agent Workflows instead. This guide is not for security exploit or vulnerability reproduction.

1. **Reproduce the reported symptom before changing code.** Capture expected vs. actual, the relevant environment, and one observable pass/fail signal. Use the closest useful layer. A green unit test doesn't disprove a bug seen only in the deployed app. Use a safe local fixture, mock, or explicitly authorized test environment; redact secrets and sensitive data.
2. **Shrink it without losing the symptom.** Reduce inputs, steps or dependencies one at a time. For intermittent failures, record the trigger or repeated-run rate, not a single green rerun. If an exact reproduction isn't feasible, name the difference, mark the diagnosis inconclusive, and document the next discriminating check.
3. **Test competing explanations.** Rank the plausible causes. Write down what observation would distinguish them and probe one assumption at a time. Use the shortest existing check or temporary instrumentation. Check whether the suspected cause actually explains the report, not just a nearby failure.
4. **Fix and prove.** If edits are authorized, apply the smallest fix that addresses the cause. Keep a focused regression test where practical; confirm it catches the original behavior and passes after the fix. Run nearby checks and remove temporary probes. Don't weaken the check or claim green when the signal is flaky or blocked.

Adapted from Matt Pocock's [Diagnosing Bugs](https://github.com/mattpocock/skills/blob/61703f8f71d668e40369940cc95e0d758d02e67b/skills/engineering/diagnosing-bugs/SKILL.md).
