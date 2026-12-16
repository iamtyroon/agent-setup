---
name: project-planning
description: Shape a product idea, plan a feature in an existing repo, or compare architecture options before coding. Routes discovery, repo onboarding, implementation plans, and technical decisions.
---

# Project Planning

Start with the requested outcome. If a repo is available, read its project instructions, relevant docs, and affected paths before choosing a route. If the project already uses BMAD (or another established workflow) for this stage, continue that workflow; don't create a parallel plan or install anything. Honor an explicitly requested workflow.

## Ask only what changes the plan

If a meaningful choice is still unresolved, ask one short question with 2-4 options grounded in the brief or repo, and allow a free-form answer. Use a picker if available, numbered choices otherwise. Example: for "plan notifications," ask whether to define what users should hear about, choose the delivery approach, or scope the first release. If they give a broad answer like "what to notify," ask one focused follow-up about which events warrant interrupting users. Don't ask again about settled details. If direction is clear or delegated, proceed and state material assumptions.

## Pick the smallest relevant route

- **Get oriented in an unfamiliar repo.** Use the reconnaissance and architecture-mapping parts of `codebase-onboarding` for a broad map. Use `repo-scan` instead when the user wants a structural inventory of a large or legacy repo (first-party code, vendored libraries, and build artifacts). Keep it local and read-only by default; skip install commands and write an HTML report only if requested. Use `code-tour` when the user wants a guided walkthrough with checked file and line anchors. Keep ordinary explanations inline; write a `.tours/` artifact only if requested. Do not run both specialists by default or repeat existing repo reconnaissance.
- **What should we build?** Read `product-lens` for product diagnosis, priorities, and scope tradeoffs. Name who benefits, the problem, the smallest useful release, and what's out. Don't invent evidence or assume the proposed feature is the answer.
- **How does it fit this repo?** Inspect the existing flow and reuse its conventions. If the repo is unfamiliar, use the reconnaissance and architecture-mapping sections of `codebase-onboarding` without generating onboarding files unless requested. Return an ordered plan with affected components, dependencies, edge cases, and concrete acceptance checks. Use `plan-canvas` only when a visual review would help and is wanted; if the tool isn't already available, offer the plan inline instead of installing it. Review feedback is not approval to implement.
- **Which technical option should we choose?** Compare viable options against actual constraints, including current stack, complexity, operations, and reversibility as relevant. Recommend one and say what would change the recommendation. Use `architecture-decision-records` to propose a durable ADR only for a consequential choice worth preserving; draft first, write only when authorized. Use `council` only when explicitly requested and if the host permits delegation.

Read only the relevant installed specialist instructions. If a specialist can't be found, continue with the matching route above. Don't turn a single question into a full planning process.

## Hand off, don't build

Return a decision or a practical plan, not code. Do not edit product files, add dependencies, or deploy on a planning request. For user-facing work, offer the UI mockup once per agreed scope if not already discussed. When moving to design or testing, pass the agreed UI scope to `frontend-design` and the acceptance checks to `testing`. Don't run these downstream workflows just because they appear in the plan.
