# Cinematic React Bits skill landing — implementation plan

**Goal:** A cinematic showcase demonstrating intelligent selection through official MCP, while preserving portable `react-bits` skill packaging.
**Spec:** `docs/design.md`; user approved cinematic direction and built-in parallel agents.
**Architecture:** React/Vite/TypeScript static site, only selected upstream components, site-owned CSS and state. No replacement installer or whole upstream catalog.

## Tasks
- [x] Three independent Astra research passes: live components, art direction, MCP/tooling.
- [x] Add failing tests for copy behavior and preference-driven static presentation; browser tests cover site shell.
- [x] Establish build and test configuration; invoke official MCP temporarily; inspect live source and preview/install selected components with official CLI.
- [x] Implement cinematic hero, interactive specimen, selection rationale and installation section.
- [x] Separate narrow finetuners audit typography, responsive rhythm, motion and accessibility; apply consolidated corrections.
- [x] Typecheck/build, unit tests and Playwright desktop/mobile/reduced-motion checks; batched visual inspection and confirmation pass.
- [x] Independent final review and README/deployment/licensing alignment.

## Constraints and review focus
- Keep skill name `react-bits`; don't imply official affiliation, hosted MCP, direct MCP installs or guaranteed invocation.
- No global MCP configuration, no unrequested commit/push, preserve existing user changes.
- Honor reduced motion reactively; keep content usable when canvas fails, hidden or offscreen.
- Clipboard failure must provide useful fallback; links and controls have visible focus and readable contrast.
- GitHub Pages base path `/reactbits.dev-skill/`; component attribution stays with installed code.
- Finetuners use bounded independent scopes, not open-ended redesign loops.
