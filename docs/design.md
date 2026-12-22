# React Bits skill — cinematic showcase

## Current approved direction (December 22)
The cinematic scope was refined by the user to match their Kiroween living field, **not its pitch deck**. Current implementation is a normal scrolling landing page with a dot-wordmark hero, a sticky same-interface transformation from labelled bad/red to good/green, reversible field waves, actual component choices and detailed discovery/process/install sections. See `superpowers/specs/2026-12-22-scroll-story-design.md`. Earlier Aurora-hero details below describe the superseded first implementation; Aurora source is retained but not rendered in the current hero.

## Intent
Keep the product named React Bits skill (`react-bits`). Teach agents to intelligently choose current React Bits components through official shadcn MCP, then demonstrate that judgment with a completely redesigned cinematic landing page.

## Approach
Selected by the user: cinematic showcase. Alternatives considered: editorial selection studio (more explanatory, less immersive) and minimal documentation (fast and clear, weak demonstration of components).

## Page experience
- Dark, cinematic canvas with oversized editorial typography, generous spacing and a distinctive restrained accent palette. No reuse of the previous landing-page layout.
- Hero: one live-discovered atmospheric React Bits background, a readable headline describing intelligent component selection, and clear Install skill / Explore the choices actions. Static fallback preserves atmosphere and readability.
- Showcase: a small number of interactive examples, each explaining the UI need, selected treatment and why it fits. Examples support the product story rather than becoming an exhaustive component gallery.
- Workflow: understand intent → search official MCP → compare candidates → inspect source → install and verify. Explain that MCP generates install commands and that the skill does not grant tools.
- Installation: copyable Claude commands and portable/OpenCode guidance; separate optional MCP setup. Link to current official documentation and repository.
- Footer: independent-project status and upstream licensing/attribution.

## Skill changes
Preserve the existing intelligent-selection workflow and `react-bits` identity. Clarify MCP-first discovery, exact live tool/source inspection and honest CLI fallback. Record a small shortlist and selection rationale before selecting showcase components; don't promise automatic invocation or universal accessibility.

## Architecture and constraints
Builder's proposal: React + Vite with TypeScript, static deployment compatible with the repository's GitHub Pages URL. Official shadcn tooling installs only the selected component implementations needed to render the page. No wholesale upstream library, offline catalog, custom installer or permanent bespoke MCP bridge. Use ephemeral stdio MCP access for this task without modifying global agent configuration.

Keep skill/reference/plugin packaging usable independently of the site. Any component source installed in the site retains its upstream license/attribution. The user must approve locally installed showcase source as part of this design; otherwise actual React Bits examples cannot be rendered locally.

## Quality gates
One dominant continuous effect per region. Protect headline/CTA contrast and immediate content availability. Semantic links/buttons, visible keyboard focus, complete touch experience, reduced-motion static presentation and narrow-screen layout. Bound canvas/WebGL work, inspect lifecycle/fallback behavior and avoid unnecessary dependencies.

## Acceptance
- Cinematic page visibly demonstrates actual selected React Bits components, not invented replicas.
- Selection rationale is grounded in live official MCP discovery/source inspection; actual route and limitations are reported.
- Skill stays named `react-bits`; README and landing install instructions agree.
- Production build/typecheck and desktop/mobile browser interaction checks pass. Verify reduced motion, copy controls, focus, overflow and console errors. Report untested physical-device/screen-reader/performance behavior honestly.

## Non-goals
No full component browser, paid Pro asset access, custom installation engine, upstream repository publication, or global MCP changes. No commit/push without request.
