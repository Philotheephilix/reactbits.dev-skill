---
name: react-bits
description: Use when building or refining React UI that needs a loader, loading state, card, box, panel, background, hero, text animation, hover effect, cursor, transition, navigation, gallery, button, toggle, or micro-interaction, even when React Bits is not named; also when choosing or integrating React Bits components.
---

# React Bits

Consider React Bits proactively when a React interface needs visual character or interaction. **Choose for the experience, not the effect.** Official tooling supplies current code; this skill supplies aesthetic judgment. A static, native or existing component can be the better answer.

## Design → discover → compare → integrate → verify

1. **Read the scene.** Inspect existing UI, tokens and stack. Identify the primary task, visual direction, density, input devices and loading/error states. Preserve the project's design language; don't turn a quiet dashboard into a demo gallery.
2. **Discover live.** Search the actual available shadcn MCP tools for the UI role and desired feel, scoped to `@react-bits`. Expand beyond literal keywords: loading → status/loader; box → card/border/surface; BG → background. Browse current categories, including Micro, using [selection guidance](references/selection.md). Avoid fixed inventories and guessed component names.
3. **Make a small shortlist.** Compare two or three plausible candidates against simpler existing UI. Choose one coherent direction; explain the pick and a rejected alternative in a sentence. Budget one dominant effect per visual region. Keep content and primary actions visually stronger than decoration.
   For a showcase, make the choice visible: state the interface's need, selected component and reason an alternative was left out. Don't pretend a decorative demo is a production account or saving operation.
4. **Inspect before installing.** View the exact live item, files, props/defaults, dependencies and registry dependencies. If MCP/CLI view returns metadata only, read the exact item JSON for source. Match JS/TS and CSS/Tailwind to the project; verify actual variants (sounds use JS/TS). Check touch/keyboard behavior, reduced-motion fallback and rendering cost. If unavailable, report it rather than inventing React Bits code.
5. **Use official delivery.** Follow [setup and capability fallbacks](references/setup.md). The current MCP supplies an **add command**, not an installation tool: run its official command separately when authorized. Without exposed MCP tools, use `npx shadcn@latest` search/view/add. Preview changes; preserve existing config and files. Never register a server globally merely to complete a component task.
6. **Integrate intentionally.** Use the fetched component's real API. Adapt palette, spacing, scale and motion to existing tokens; preserve necessary styles/assets and upstream attribution. Keep labels, content and actions usable without hover or animation. Reserve dimensions for loading states; connect pending/success/error feedback to real operations.
7. **Verify the experience.** Run the project's tests/typecheck/build. Inspect desktop and mobile, keyboard focus, reduced motion, readability, layout stability and console errors. Check cleanup/offscreen behavior for continuous effects. Report what was tested and any limitation; a successful download is not a working interface.

## Delivery note

Briefly state: selected treatment + why; exact item/variant + delivery route; integration changes; checks actually run. Don't dump a catalog or make the user choose among dozens of effects.
