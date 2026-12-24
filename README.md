**This repository is no longer maintained now that the official React Bits skill has been released. Please use the [official skill](https://reactbits.dev/get-started/skill) instead.**

# React Bits skill

The **React Bits skill** (`react-bits`) for coding agents. Helps agents choose and integrate [React Bits](https://reactbits.dev) loaders, cards, backgrounds, text treatments and micro-interactions—even when you never mention React Bits. Includes aesthetic judgment and official shadcn MCP/CLI guidance.

It teaches **how to choose and compose**, not another installation system: understand the scene, discover current candidates, compare a small shortlist, protect hierarchy/accessibility, then use the **official shadcn MCP or CLI**. A quiet static card can beat a flashy animated one.

## Install the skill

### Install with skills.sh

Listed on [skills.sh — react-bits](https://skills.sh/philotheephilix/reactbits.dev-skill/react-bits). Install with the Skills CLI:

```bash
npx skills add https://github.com/philotheephilix/reactbits.dev-skill --skill react-bits
```

Follow the CLI prompts to select your supported coding agent and installation scope. This installs the **skill instructions and references**, not React Bits components or an MCP server. See the [Skills CLI documentation](https://skills.sh/docs/cli) for supported options.

### Manual installation

Clone this repository, then copy the complete `react-bits/` directory into your project's `.opencode/skills/react-bits/` (OpenCode) or `.agents/skills/react-bits/` (compatible agents). Keep its reference files beside `SKILL.md`. Do not overwrite an existing skill without reviewing it.

The skill's description advertises ordinary UI needs. Automatic selection remains the agent's decision, not a guaranteed hook; explicitly ask to use `react-bits` if needed. The skill does not install an MCP server or grant tools/permissions.

## Use it

- “Build a calm account dashboard with loading states and profile details.”
- “Make this creative portfolio's background and project cards feel cinematic.”
- “Add an accessible mobile settings toggle with saving feedback.”

Expect a reasoned treatment, exact live item/variant, official delivery route, and checks actually run—not a component dump or animation everywhere.

## Official MCP, without another installer

React Bits uses the **shadcn stdio MCP server**, not a hosted React Bits MCP URL. Merge the `@react-bits` registry into the consuming project's existing `components.json`:

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Use already exposed MCP tools when available. No agent MCP registration is needed to use the official CLI:

```bash
npx shadcn@latest search https://reactbits.dev/r/registry.json --query "loader" --limit 10 --json
npx shadcn@latest add https://reactbits.dev/r/SpotlightCard-TS-TW.json --dry-run
```

A temporary stdio client can call MCP without persistent agent registration, but still is a client. Current MCP generates add commands; execution/install is a separate step. Detailed setup, configuration preservation and fallbacks: [setup.md](react-bits/references/setup.md).

## What's here

- [SKILL.md](react-bits/SKILL.md): proactive selection and integration workflow.
- [selection.md](react-bits/references/selection.md): aesthetic roles, composition, accessibility and rendering budget.
- [setup.md](react-bits/references/setup.md): official capabilities, client setup and CLI fallback.

## Migration from v1

The custom `rb-add.mjs`, generated offline catalog and refresh workflow have been retired. Use official `shadcn search`, `view`, and `add` instead. Existing downloaded components are not changed. The rewrite removes frozen inventory claims and keeps current source, props, file targets and dependency resolution with upstream tooling. Free React Bits and paid React Bits Pro are distinct.

## License

This repo's own code is [MIT](LICENSE). The landing page includes only Aurora, SpotlightCard and Magnet installed through official tooling. Those implementations remain under [MIT + Commons Clause, © David Haz](THIRD_PARTY_NOTICES.md). They are website dependencies, not part of the portable skill or a component distribution. This is an independent skill, not the official React Bits MCP or Pro Agent Kit.

## Cinematic landing page

The React/Vite landing page uses a living dot field adapted from the author's Kiroween project. Native scrolling transforms a labelled cluttered interface into a considered one, with reversible red-to-green field waves. Three full-stage interfaces follow: an original illustrated music release with real SpotlightCard and silent visual preview controls, a native project workspace with filtering and inline details, and an event pass with edition selection and a bounded Magnet save action. Their content is fictional; controls use local state, not audio, payments or backend services. Compact source notes, detailed MCP workflow and working installation follow. It is not a pitch deck and does not intercept scrolling. Reduced motion presents both comparison states without choreography; the atmosphere can be paused. The component shortlist was researched by separate Astra agents using official shadcn MCP and exact registry source inspection.

```bash
npm ci
npm run dev
npm test
npm run build
npm run test:browser
```

Development URL: `http://127.0.0.1:5173/reactbits.dev-skill/`. Production output is `dist/`, with GitHub Pages base `/reactbits.dev-skill/`. Browser tests require Playwright Chromium (`npx playwright install chromium`). The portable skill remains exclusively in `react-bits/`.

## Production SEO and agent discovery

The production build pre-renders the landing page so product information and installation are readable without JavaScript. It publishes canonical/social metadata, structured data, a sitemap, an agent-readable `llms.txt` index, a complete `llms-full.txt` guide and the current skill/reference Markdown files. Visible references link the creator website and official MCP/shadcn documentation.

See [SEO and agent browsing](docs/seo-and-agent-browsing.md) for hosting constraints and verification. GitHub Pages project-level `robots.txt` is **not** the origin's effective robots file; root-site ownership or a custom-domain deployment is needed to control that. Discovery files do not guarantee indexing, agent ingestion or search rankings.
