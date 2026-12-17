# Agent Setup

Install one unified skill setup across your coding agents. Pick the workflow by what you want to do, not by memorizing every specialist.

## Install on a new computer

1. Install Node.js 22+ and the provider CLIs you want T3 to use. The installer detects existing CLIs; it does not install them.
2. Clone this repo and run the launcher:
   - Windows (PowerShell): `.\install.ps1`
   - macOS / Linux: `bash install.sh`
3. Pick clients, tools, and CLI packs in the terminal. Review the plan, then type y to apply it.
4. If you selected T3 Code, open it and sign in to any providers that aren't already authenticated.

| If you want to… | Run from the repo root |
| --- | --- |
| Preview the same defaults as the full unattended install | `node scripts/install.mjs --yes --dry-run` |
| Install those defaults without the menu | `node scripts/install.mjs --yes` |
| Install skills only, without tool downloads | `node scripts/install.mjs --skills-only` |
| Install for Codex and Claude with only Playwright and GitHub CLI | `node scripts/install.mjs --targets codex,claude --tools playwright,gh` |

To include the Roblox Studio setup guide, add `--editors roblox`. Editor choices give you manual setup instructions; they do not turn on MCPs or grant editor permissions.

The launcher installs user-level skills for all supported clients and provisions the selected tools: Playwright with Chromium, Context7 CLI, CodeGraph CLI, T3 Code, GitHub CLI (`gh`), RTK, and Tokless. It doesn't install provider CLIs, hooks, or MCP connections. Existing different skills are reported rather than overwritten. Reinstalling updates only the marked routing block in global instructions. A project or client can override or disable skill discovery.

Add `--dry-run` to preview any custom selection without making changes, or use `--tools-only` to retry just tooling. Use `--open-t3` to start the local T3 web app from the launcher where supported; otherwise open T3 Code or run `t3 --host 127.0.0.1`. The installer does not start a background service or enable remote access.

### GitHub CLI

Use `gh` for GitHub instead of adding a GitHub MCP. Existing installs are preserved. The launcher can install it with WinGet on Windows or Homebrew where available. On other setups, follow the [official GitHub CLI install instructions](https://cli.github.com/) and rerun if needed. Sign in separately with `gh auth login`.

### T3 Code and existing accounts

The installer detects supported CLI binaries on this machine and seeds a fresh T3 profile with a portable subset of the original appearance, interaction, and provider choices. For Codex, Claude Code, OpenCode and Antigravity, the preset only enables the CLI adapters it detects. T3 uses the local provider's existing session and verifies readiness when it opens. If a provider is missing or signed out, install it or sign in under **Settings > Providers**. Sign-ins on a different machine don't transfer. The installer never copies passwords, API keys, session files, chat history, browser profiles, or machine-local paths, and leaves either existing T3 settings file untouched.

The usual install uses T3's official npm launcher for Windows, Linux, and Apple Silicon. Intel Macs need Homebrew for the official desktop app. Playwright may need system browser dependencies on Linux. The installer attempts to download Chromium but does not install operating-system packages or elevate itself. If only the Chromium download fails, the other tools still install. Rerun with `--tools-only` once the download is reachable.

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

### Try the two new on-demand workflows

- **UI Demo:** "Record a 20-second walkthrough of this feature." The agent rehearses the flow, checks the result, then records it in a fresh Playwright browser session. Asking for a mockup or screenshot does not start a recording.
- **Benchmark Optimization Loop:** "Measure the current load time, compare two changes, and keep only a faster version that still passes the same checks." Testing picks the specialist only when you ask for a measured comparison or improvement.

Neither workflow is always on. There is no separate ECC installation or new MCP to configure.

### Portable defaults and extra skills

- **Always on:** Caveman and I Have ADHD are shared skills. The installed routing carries their concise, step-first defaults even when a client does not eagerly load skill files. Explicit user preferences override these defaults. For clients that require a manual rules paste, see the routing column above.
- **On demand:** Gmail, Git Workflow, Error Handling, Growth Log, Inherit Legacy Style, Production Audit, and Plankton Code Quality. Plankton here is a review guide, not an edit hook or a subprocess installer.
- **Defensive only:** Posture Assessment and Incident Triage are separate opt-in-by-request guides, not an offensive toolkit.
- **Codex target extras:** Thread, computer-use, in-app browser, router, and router-media guides. These use only capabilities already available in the host; installing the guides does not install a proxy, subscription, connector, or permissions. Other clients that also discover `~/.agents/skills` may see the files but cannot use unavailable Codex capabilities.

## RTK and Tokless

Both are selected by default in the terminal menu and with `--yes`.
The installer preserves existing commands and otherwise installs the pinned
[RTK OSS](https://github.com/rtk-ai/rtk/releases) and [Tokless](https://github.com/HoangP8/tokless/releases) binaries
into `~/.local/bin` after checking SHA-256. Add that directory to your user
PATH if your shell doesn't already include it. The installer does not run
`rtk init` or the Tokless setup command; your agent rules, hooks, and MCP
settings stay unchanged. Pinned assets cover Windows x64, macOS x64/ARM64,
and Linux x64/ARM64. RTK archive extraction needs `tar`.

## Portable CLI packs

The terminal menu and `--yes` include all three packs by default. Choose
`none` in the menu to skip them, or pass `--packs none` with `--yes`.
For just one pack, run:

```sh
node scripts/install.mjs --tools-only --tools none --packs git-cloud-android
```

- **`git-cloud-android`:** Git, GitHub CLI, Vercel, Netlify, Firebase, Clerk, Convex, and Android Platform Tools (`adb` and `fastboot`).
- **`runtimes`:** Node.js/npm/npx check, pnpm, Bun/bunx, Python/pip (and the Windows `py` launcher when provided), uv/uvx, .NET SDK, Zig, and a Windows WinGet check.
- **`game-utilities`:** Rojo, Aftman, Roblox Creator Skills CLI, ripgrep, fzf, jq, curl, OpenSSH client, FFmpeg/ffprobe, tar, and PowerShell 7.

The installer keeps detected commands and does not sign in to cloud services,
or change existing agent settings. The CLI packs never enable Windows features. It uses WinGet, Homebrew, or npm
where supported. On Debian/Ubuntu it uses APT when already running as root;
otherwise it prints the relevant package command and official links rather
than invoking `sudo`. Review system changes before choosing to run any
follow-up command. Rojo and archived Aftman get upstream setup instructions
unless already available. Installing `rcs` adds the CLI only; it does not
initialize the Roblox workflow or overwrite the unified skills.
Run `--dry-run --tools-only --tools none --packs all` to see the plan.

### Optional Windows features

WSL and the Windows OpenSSH Client are separate opt-ins. Neither the CLI
packs nor `--yes` enables them. The Windows terminal menu leaves both off
unless you select them. To preview or retry just these features:

```powershell
.\install.ps1 --tools-only --tools none --windows-features wsl,openssh-client --dry-run
```

To apply the plan, remove `--dry-run` and use an Administrator PowerShell.
The installer won't elevate itself or restart Windows. WSL uses
`wsl --install --no-distribution`, so it doesn't install a Linux distro.
Windows may ask for a restart. The OpenSSH option only installs the Windows
client capability if needed; it does not install or start an SSH server.
See [Microsoft's WSL commands](https://learn.microsoft.com/windows/wsl/basic-commands)
and [OpenSSH setup](https://learn.microsoft.com/windows-server/administration/openssh/openssh_install_firstuse).

## What gets installed

- [Unified routing](instructions/unified-routing.md) is the common behavior. Frontend Design and UI Mockups use the same design choices without asking twice. UI Mockups can route to branding, Taste, UI Motion or Genjutsu, and Three.js when relevant.
- **Reusable verification and debugging:** Testing can [create or refresh a project verification map](skills/testing/references/verification-maps.md) or [diagnose a stubborn app bug](skills/testing/references/hard-bug-diagnosis.md). Agent Workflows can [turn repeated mistakes into project guardrails](skills/agent-workflows/references/repeat-mistake-guardrails.md) when asked. These are routes inside existing skills, not new commands or hooks. See the [Agent Setup verification map](docs/verification/README.md) for a runnable example.
- [UI Demo](skills/ui-demo/SKILL.md) records a requested walkthrough of a running web UI using your existing Playwright setup. [Benchmark Optimization Loop](skills/benchmark-optimization-loop/SKILL.md) is an on-demand Testing route for measured improvements and comparisons. Both are standalone adaptations; the installer does not add the rest of ECC.
- `skills/` contains the shared pack. It includes the coding defaults, frontend specialists, Testing, Project Planning, Code Review, Agent Setup, Agent Workflows, and the video-script pair. The portable Taste edition keeps Regular Taste and GPT Taste without a Stop hook or an asset download. Regular Taste includes a product-led page plan, design dials, and rendered checks; GPT Taste is the bolder launch option. The installer still preserves existing local copies. Reconcile conflicts intentionally: review local and repo guidance, put useful portable changes in the repo, and back up local files before applying the reviewed result.
- Existing Codex Roblox, Unity, TouchDesigner, and personal utilities plus both clients' Ponytail reports remain in the repo. The installer includes the selected native extras. Old aliases already covered by the unified routes are not installed. It doesn't delete an older copy on an existing machine.
- The selected CLI tools run on demand. Use Playwright from scripts, `ctx7` for version-aware docs, and `codegraph` for code relationships. RTK and Tokless are installed as commands only. Context Mode, ECC, and MCPs are not part of the tools install. The Codex config and role templates remain under `.codex/`; [Codex notes](codex/README.md) cover optional setup. The pack does not restore the old OpenCode plugin or project agents.

See [optional editor connections](instructions/optional-editor-connections.md) for Roblox Studio, Godot, and Node REPL.

See [upstream notices](notices/README.md) for attributions.

## Verify installer changes

Run `node --test scripts/install-skills.test.mjs scripts/install-tools.test.mjs` to exercise dry-run, installs into a temporary home, conflicts, and repeat installations. Syntax-check both launchers before merging. The test never writes to your real home.
