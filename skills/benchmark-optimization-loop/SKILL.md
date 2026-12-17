---
name: benchmark-optimization-loop
description: Compare implementations or improve speed, correctness, reliability, memory, tokens, or cost using a reproducible baseline and bounded experiments. Not for routine test runs or speculative tuning.
license: MIT
metadata:
  origin: ECC (adapted for Agent Setup)
---

# Benchmark Optimization Loop

Use this when the request calls for a measured comparison or repeated optimization. A one-off regression check belongs in normal Testing. A plan-only request stops at the benchmark design.

1. **Specify the target.** Define the user outcome, a primary metric and its measurement scope (for example tokens returned vs. full-session tokens), correctness constraints, representative cases and independent expected results. Set a bounded time, variant and expense budget. Ask one concrete question only if a missing tradeoff or target materially changes the work.
2. **Measure a baseline.** Record the exact command, build or tool versions, environment and input set. Keep the fixture and evaluator stable. Use comparable repeats and distinguish cold from warm runs when relevant.
3. **Compare one hypothesis at a time.** Change one factor per variant. Record commands, runs, failures, retries, timeouts and costs. Count failed tasks in the denominator; do not trade correctness for a prettier speed number.
4. **Choose and verify.** Reject anything that fails a hard constraint. Repeat baseline and winner under the same conditions, check an independent acceptance case where possible, and report the result as the best measured variant, not a global optimum. Stop at the budget or when gains are within noise.
5. **Report or retain.** Give baseline vs. candidate, absolute and relative change where useful, correctness checks, repeatability and limits. Keep a small ledger with reproduction commands and evidence. Promote a winner only when implementation is in scope and rollback is clear.

Use an isolated test environment and authorized data. No production load, paid calls, new background jobs, external writes, or deployment without separate authorization. Ask before redefining what counts as success; if the evaluator changes, rerun the baseline and candidates. When reached through Testing, hand back evidence without re-entering the router.

Adapted from [ECC Benchmark Optimization Loop](https://github.com/affaan-m/ECC/blob/212717e508c9a0f30032cda16d192cc5c3fa976b/skills/benchmark-optimization-loop/SKILL.md). See the bundled MIT license.
