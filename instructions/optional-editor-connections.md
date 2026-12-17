# Optional editor connections

The default installer does not register MCPs or install game editors. Enable
only the connection you need, in a client you trust. Test editor connections
against a disposable project before using them on important work.

## Roblox Studio

Install Studio on Windows or macOS, then follow [Roblox's MCP setup](https://create.roblox.com/docs/studio/mcp). In Studio's Assistant settings, enable Studio as an MCP server and use Quick Connect for your client (for example, Codex or Claude Code). If you configure the client manually, use the matching entry below. Restart the client and check Studio's connection indicator.

Windows:
```toml
[mcp_servers.Roblox_Studio]
command = "cmd.exe"
args = ["/c", '%LOCALAPPDATA%\Roblox\mcp.bat']
```

macOS:
```toml
[mcp_servers.Roblox_Studio]
command = "/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP"
```

Use the TOML examples for Codex only. For JSON-based clients, use the Roblox
documentation's equivalent JSON entry. Don't add a duplicate if Quick Connect
already registered it. The connection can modify Studio content; don't grant it
to clients you don't trust.

## Godot

This is the existing [Godlink MCP](https://github.com/tomyud1/godot-mcp)
integration. Install its matching add-on in the Godot project, enable the
plugin in Project Settings, and open that project in Godot. Then configure a
client. The repository's Codex config includes a disabled-by-default Godot
entry; set `enabled = true` there only when you intend to use it, or add it
to a separate client's settings according to the upstream instructions.

For clients on Windows that cannot launch `npx` directly, use `cmd.exe`
with arguments `/c`, `npx`, `-y`, and `godot-mcp-server@0.6.1`.
Do not register both variants. Verify with a read-only scene query in your
test project before asking for edits.

## Node REPL

On Martian, `node_repl` comes from the Codex Desktop installation. Use it
where the client exposes it rather than copying the executable or its
machine-specific MCP entry. It keeps JavaScript variables between calls,
which is handy for exploring data or prototyping a small function. It isn't
the Playwright browser connection. On other clients, run `node` for an
interactive JavaScript shell or use a saved Node script for repeatable work.
