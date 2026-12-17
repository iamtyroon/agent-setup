# Project verification maps

Use this when asked to make or refresh a reusable verification map, or read the relevant entry when a project already has one. This is a thin index into existing checks, not a new test runner, global skill, or substitute for executing a test. Use the repo's own docs location if it has one; otherwise use docs/verification/README.md and one short Markdown card per feature. Reuse existing coverage instead of duplicating it. Do not create files on an ordinary verification request.

1. **Pick a surface and a flow.** Choose one important behavior to start. Identify the real entry point (CLI, web, desktop, mobile, API), the documented run command and fixture, and the success signal. Read the repo before asking for missing setup. Use isolated, authorized test data. Prefer the existing test or browser harness; if none exists, document the gap and propose the smallest check rather than introducing a dependency.
2. **Write one rerunnable card.** Name the behavior, the setup and reset steps, how to trigger it, the command or interaction, and the exact expected result. Include negative and persistence branches only when they can change the outcome. Give a code/test pointer and say how evidence is captured. Mark unrun steps as unverified; don't claim a behavior from a screenshot that doesn't prove it.
3. **Prove the first flow.** Run the documented check when authorized, confirm the work actually happened, and capture only the evidence needed. Don't ship secrets, user data, production endpoints, or raw logs in the card.
4. **Keep it small.** The index should say what each card covers and optional smoke-test order. On later changes read only the affected cards. When asked to refresh a map, rerun the touched path and fix stale setup, commands, or expectations. Don't change a baseline to hide a regression.

Example: [Agent Setup verification map](https://github.com/iamtyroon/agent-setup/tree/main/docs/verification) in the source repo (optional background, not required to run this workflow).

Adapted from Lauren Tan's [creation](https://github.com/cursor/plugins/blob/21fd23b108e61ccfbc99f48a07a3168dbec8e052/pstack/skills/create-verification-skill/SKILL.md) and [maintenance](https://github.com/cursor/plugins/blob/21fd23b108e61ccfbc99f48a07a3168dbec8e052/pstack/skills/maintain-verification-skill/SKILL.md) playbooks.
