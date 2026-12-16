# Agent Setup

Install one unified skill setup across your coding agents. Pick the workflow by what you want to do, not by memorizing every specialist.

## Install on a new computer

Install Node.js 22+ and the coding clients you want to use. Clone this repo, then run:

- Windows (PowerShell): `.\install.ps1`
- macOS / Linux: `bash install.sh`
- Preview changes: `node scripts/install-skills.mjs --dry-run`
- Choose clients: `node scripts/install-skills.mjs --targets codex,claude,opencode`

The default is all supported clients. It installs user-level files, not the clients. No package downloads, hooks, sign-in data, or MCP settings are installed. It leaves a different existing skill alone and reports the conflict. On reinstall, unchanged files are skipped and only the marked routing block in global instructions is updated. A project or client can override or disable skill discovery.

| Client | Global skills | Global routing |
| --- | --- | --- |
| [Codex](https://developers.openai.com/api/reference/cli) | `~/.agents/skills/` | `${CODEX_HOME:-~/.codex}/AGENTS.md` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` (or `CLAUDE_CONFIG_DIR`) | `CLAUDE.md` in that config directory |
| [OpenCode](https://opencode.ai/docs/skills/) | `~/.config/opencode/skills/` (honors XDG and `OPENCODE_CONFIG_DIR`) | `AGENTS.md` in that config directory |
| [Cursor / Grok Build](https://docs.grok.com/build/agents-window/skills) | `~/.cursor/skills/` (Grok terminal also finds the pack via the shared Codex folder when both targets are installed) | Paste [Unified Routing](instructions/unified-routing.md) into User Rules for always-on guidance |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `~/.gemini/skills/` | `~/.gemini/GEMINI.md` |
| [Google Antigravity](https://antigravity.google/docs/skills/) | `~/.gemini/config/skills/` | `~/.gemini/GEMINI.md` |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) and [VS Code Copilot](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `~/.copilot/skills/` (Copilot CLI honors `COPILOT_HOME`) | Copilot CLI reads `~/.copilot/copilot-instructions.md`; VS Code discovers the skill files |

Open a fresh session or use your client's skill reload command. Try “mock up a product hero for a bicycle shop” or “help me plan a change in this repo.” Clients differ in slash commands and available tools; if a slash command isn't listed, ask for the installed skill by name. Remote or cloud sessions need the pack on their own machine.

## What gets installed

- [Unified routing](instructions/unified-routing.md) is the common behavior. Frontend Design and UI Mockups use the same design choices without asking twice. UI Mockups can route to branding, Taste, UI Motion or Genjutsu, and Three.js when relevant.
- `skills/` contains the shared pack. It includes the coding defaults, frontend specialists, Testing, Project Planning, Code Review, Agent Setup, Agent Workflows, and the video-script pair. The portable Taste edition keeps Regular Taste and GPT Taste without a Stop hook or an asset download.
- Existing Codex game, Roblox, TouchDesigner, and personal utilities plus both clients' Ponytail reports remain in the repo. The installer includes the selected native extras and Codex game references. Old aliases already covered by the unified routes are not installed. It doesn't delete an older copy on an existing machine.
- Tooling such as CodeGraph, Context Mode, rtk, ECC, and MCPs is separate from these skill files. Keep existing connections or install the tools you want independently. The Codex config and role templates remain under `.codex/`; [Codex notes](codex/README.md) cover optional setup. The pack does not restore the old OpenCode plugin or project agents.

See [upstream notices](notices/README.md) for attributions.

## Verify installer changes

Run `node --test scripts/install-skills.test.mjs` to exercise dry-run, installs into a temporary home, conflicts, and repeat installations. Syntax-check both launchers before merging. The test never writes to your real home.
