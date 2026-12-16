# Codex global baseline

This is an optional baseline; the installer merges the shared routing block without replacing user instructions.

- Read the active project `AGENTS.md` before changing files.
- Use `.agents/skills/` for Codex skills; this setup copies vendored skills there.
- Always-on skills: load `karpathy-guidelines` and `ponytail` at the start of any
  coding task without being asked. `karpathy-guidelines` decides scope, `ponytail`
  decides size; on conflict take the smaller diff.
- Keep networked tools read-only by default. Ask before publishing, pushing,
  merging, changing third-party resources, or modifying credentials.
- Never commit secrets, auth files, MCP tokens, private session logs, or machine
  paths.
- Validate trust-boundary inputs, review diffs, and run the smallest relevant
  verification after changes.

Project-local Codex roles and portable MCP defaults live in `.codex/`.

Portable route source: [Unified Routing](../instructions/unified-routing.md).
