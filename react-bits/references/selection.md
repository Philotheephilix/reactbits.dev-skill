# Aesthetic selection

## Start with purpose

Read the surrounding interface before browsing. Name its mode: **operate** (complete a task), **read** (understand), **persuade** (decide/act), or **experience** (explore the work). Set a visual direction from the user's brief and existing product—not from whichever demo looks most impressive.

For every candidate ask:
- Does this clarify state, reinforce hierarchy or express the brand?
- Does it still work with real copy, images and many instances?
- What does it cost in attention, dependencies and rendering?
- Would a simple static surface accomplish the task better?

## Search by role, then feel

These names are starting points, **not an authoritative catalog**. Verify their live availability, variants, source and API before selecting. Search names and descriptions; fuzzy search can miss synonyms. Broaden the query or page through current registry results. Registry entries include variants and supporting sound items, not only unique visual components.

| UI need | Search / candidate direction | Selection gate |
| --- | --- | --- |
| Loader / async feedback | status, loader, progress; StatusMark, LatticeLoader | Honest pending/success/error state; reserve space; don't imply measurable progress when unknown. |
| Box / card / panel | card, border, surface; SpotlightCard, BorderGlow, TiltedCard, GlassSurface | Keep content dominant. A profile-data card does not automatically warrant holographic ProfileCard. |
| BG / hero atmosphere | background + desired mood; Aurora, DarkVeil, Silk, Dither | One atmospheric layer, readable foreground, bounded render cost and a static fallback. |
| Text / section entrance | text, reveal, fade; BlurText, SplitText, FadeContent, AnimatedContent | No delay to essential reading; accessible text remains available; avoid animating every heading. |
| Navigation / gallery | nav, menu, gallery; PillNav, CardNav, Masonry | Preserve information architecture, focus order, touch access and expected navigation. |
| Control / micro-interaction | switch, toggle, button; SquishSwitch, SpringCheck, HoldButton | Correct labels/state semantics; avoid ornamental gestures for ordinary actions. |
| Cursor / hover | cursor, spotlight, hover | Enhancement only, never a prerequisite. Usually unsuitable for mobile-first or dense task UI. |

Current free visual categories include Text Animations, Animations, Components, **Micro** and Backgrounds. Sounds are a separate registry family. React Bits **Pro** is a separate paid offering: do not promise its blocks/templates/Agent Kit through the free registry or assume entitlement.

## Compose, don't accumulate

- **Quiet dashboard:** prefer existing surfaces, clear typography, reserved skeletons/status. Reject a flashy profile card or looping BG unless the brief calls for it.
- **Expressive creative landing:** compare a cinematic background + restrained spotlight cards against a luminous background + dimensional cards. Pick one pair, not both. Images, headline and CTA remain the hierarchy anchors.
- **Mobile settings:** use a labeled accessible switch; SquishSwitch is an optional live candidate, not a mandate. Provide actual saving/saved/error state, rollback/retry where appropriate, and prevent repeated network saves during dragging.

Match colors, radius, spacing and timings across components. “More animation” is not a design direction. A repeated card grid may need a single shared effect instead of a renderer per card.

## Accessibility and performance gates

- **Keyboard/touch:** visible focus, usable targets, complete content without hover; verify names, roles and controlled state. Do not assume upstream code is automatically compliant.
- **Reduced motion:** inspect the implementation, honor `prefers-reduced-motion`, offer static/non-motion presentation. Removing animation must not remove content or functionality.
- **Feedback:** non-color state indication, real async state, appropriate announcements; sound is optional, user-controlled and never the only feedback.
- **Layout:** explicit container dimensions where required, stable loading layout, long text and narrow viewport checks, contrast over every background state.
- **Render budget:** inspect canvas/WebGL, continuous RAF work, instance count and dependencies. Pause offscreen/hidden effects where supported; verify disposal, event cleanup and no-context fallback. Test representative devices; don't invent performance claims.
- **Framework:** client boundaries for browser APIs, hydration safety, type-only imports where required and Tailwind source scanning. Use actual fetched APIs instead of recreating the animation.

For integration, verify contrast (4.5:1 normal text, 3:1 large text), target sizes (WCAG 2.2 minimum 24 CSS px subject to exceptions; prefer 44px mobile controls), and preference changes after mount. Order async requests so stale responses cannot overwrite newer intent. Test partial WebGL initialization failure/context loss as well as normal cleanup. Check the upstream license for intended use; React Bits uses MIT + Commons Clause, not unrestricted plain MIT.

Distinguish conceptual/source-only evaluations from rendered UI tests. Neither source inspection nor this checklist certifies accessibility or runtime performance.

If a candidate fails these gates and fixing it would overwhelm the purpose, select a simpler treatment. Describe why; no apology required.
