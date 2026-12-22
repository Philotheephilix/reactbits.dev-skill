# Official delivery and MCP capabilities

## Route by what's actually available

1. **Host exposes shadcn MCP:** discover tool signatures first. Inspect configured registries, search/list `@react-bits`, view exact items, request an add command. Current tools include `get_project_registries`, `search_items_in_registries`, `list_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, and `get_audit_checklist`. Names/prefixes can vary by client/version. Example search arguments are `{"registries":["@react-bits"],"query":"loader","limit":10}`. Examples may be absent; read live source/docs instead.
2. **No exposed MCP tools:** use the official CLI below. Do not claim to have called MCP. No persistent registration is required for CLI access.
3. **No CLI access:** fetch the public registry JSON and item JSON for read-only discovery/inspection. Check HTTP success, parse JSON and validate shape/content; HTML is not component source. State that installation was not performed. If retrieval fails, report the blocker—never invent React Bits code.

The React Bits registry URL is **not an MCP endpoint**. Official shadcn MCP is a local **stdio** server launched by `npx -y shadcn@latest mcp`; it reads the consuming project's configuration. A temporary MCP protocol client can initialize/list/call it without adding it to a coding agent's MCP list, but it still needs an MCP client and project context. This is not a remote HTTP service or magic tool access from a skill. Prefer CLI over maintaining a bespoke MCP bridge.

The current MCP's `get_add_command_for_items` returns a shell command; it does not write/install components. Execute that command separately within the authorized task, then inspect changes. An audit checklist is not a test result.

**Inspect the actual response:** in live verification, `view_items_in_registries` returned only item metadata/file count despite advertising file content. If source/props/dependencies are missing, fetch the exact public item JSON (or inspect CLI `add --view` / installed files). Do not treat a metadata view as source inspection. `shadcn view` may also summarize instead of printing source.

## Project registry

Inspect the consuming project's `components.json`; **merge** this entry into existing `registries`, retaining schema, aliases, style and unrelated registries:

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Do not replace a valid file with this partial example. If uninitialized, follow `npx shadcn@latest init --help` for the project's actual framework. Creating config/installing dependencies must be within the user's authorized task.

## Official CLI fallback

Run from the consuming project, not the skill folder. Check `--help` for installed CLI/version capabilities.

```bash
npx shadcn@latest search @react-bits --query "card" --limit 10 --json
npx shadcn@latest view @react-bits/SpotlightCard-TS-TW
npx shadcn@latest add @react-bits/SpotlightCard-TS-TW --dry-run
npx shadcn@latest add @react-bits/SpotlightCard-TS-TW
```

Without a configured namespace, direct public URLs work with official tooling:

```bash
npx shadcn@latest search https://reactbits.dev/r/registry.json --query "loader" --limit 10 --json
npx shadcn@latest view https://reactbits.dev/r/SpotlightCard-TS-TW.json
npx shadcn@latest add https://reactbits.dev/r/SpotlightCard-TS-TW.json --dry-run
```

Use exact live item names. Typical visual variants: JS-CSS, JS-TW, TS-CSS, TS-TW; sound items: JS or TS, e.g. SoundPebble-TS. The official installer handles files, targets, package/dev dependencies and linked registry dependencies. Review them instead of reproducing dependency parsing/path handling. Never pass `--overwrite` blindly. Inspect diffs, preserve existing customizations, use the project's package manager and run checks after installation.

Read-only sources: `https://reactbits.dev/r/registry.json`, `https://reactbits.dev/r/<exact-item>.json`, `https://reactbits.dev/llms.txt`. Descriptions/categories in llms.txt can lag registry entries; missing metadata is not proof an item doesn't exist.

## Optional persistent host setup

Only configure when requested. Keep the server rooted in each consuming project so it sees the right `components.json`. Preserve unrelated client config.

**OpenCode V2** (configuration reloads live):

```bash
opencode mcp add shadcn -- npx -y shadcn@latest mcp
opencode mcp list
```

Equivalent project `opencode.json` fragment:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "shadcn": { "type": "local", "command": ["npx", "-y", "shadcn@latest", "mcp"] }
    }
  }
}
```

**Claude Code / Cursor / VS Code:** upstream supports `npx shadcn@latest mcp init --client claude` (or `cursor`, `vscode`). Follow that client's enable/reload instructions. **Codex:** manually merge `[mcp_servers.shadcn]`, `command = "npx"`, `args = ["-y", "shadcn@latest", "mcp"]` into `~/.codex/config.toml`. **Antigravity:** use upstream's current `mcpServers` example/path guidance. Client formats differ; don't paste Claude format into OpenCode V2.

Sources: [React Bits MCP](https://reactbits.dev/get-started/mcp), [shadcn MCP](https://ui.shadcn.com/docs/mcp), [OpenCode V2 MCP](https://opencode.ai/docs/mcp-servers).
