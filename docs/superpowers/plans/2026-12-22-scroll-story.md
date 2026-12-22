# Scroll Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build the approved red-to-green animated landing page with native scrolling.
**Architecture:** A scrolling Landing shell owns active section/field mood. A focused DesignTransition owns sticky progress and interface transformation. Existing Specimen, Workflow and Installation retain real interactions.
**Tech Stack:** React, TypeScript, Vite, Canvas 2D, CSS, Playwright.
**Spec:** `docs/superpowers/specs/2026-12-22-scroll-story-design.md`

## Global Constraints
- Native scroll; no slide navigation or wheel interception.
- Preserve React Bits skill, official MCP, real components and license output.
- Labels reinforce color. Reduced motion presents both designs statically.
- No global configuration, commit/push or deployment.

## Review Focus
- Deep anchors and backwards scroll update the field correctly.
- Focus survives motion preference and component selection updates.
- Narrow phones and short viewports retain all content without clipping.
- Canvas unavailable: readable heading and actions remain.
- Paused/reduced motion: continuous CSS and canvas motion stop.

### Task 1: Native landing and field integration
Files: `src/Landing.tsx`, `src/main.tsx`, `src/landing.css`, `src/Field.tsx`; tests `tests/browser/showcase.spec.ts`.
- [x] Add failing native-scroll/red-green browser assertions; run against incumbent (both failed because comparison absent).
- [x] Render all sections in normal document flow, one persistent field follows active section, native anchors, hero entrance, pause.
- [x] Preserve accessible HTML wordmark fallback and license attribution for Kiroween code.

### Task 2: Scroll-driven design correction
Files: `src/DesignTransition.tsx`, `src/landing.css`, `src/App.tsx`; same browser tests.
Interface: `DesignTransition({onTone:(good:boolean)=>void})`; section `#design-story` exposes readable state labels. Specimen gets animated keyed visual content without replacing focused controls.
- [x] Assert transformation progress changes geometry and red/green state reverses on native scrolling.
- [x] Build sticky labelled before/after example with same elements; animate spacing, hierarchy, rotation and clutter away.
- [x] Reduced motion displays before and after together; no sticky animation.
- [x] Preserve real SpotlightCard, Magnet and copy controls; animate scene changes.

### Task 3: Verification and alignment
Files: browser tests, README, docs, notices.
- [x] Run unit suite (3), build, production browser suite (21), audit (zero vulnerabilities) and diff check.
- [x] Capture desktop/mobile; make one batched correction and confirm.
- [x] Independent review; resolve concrete findings and document new behavior without claiming deployment.

## Final evidence
Independent Astra review found four issues: paused newly selected specimens froze blurred, 320px preview text overlapped, short landscape headings clipped, and reduced motion lacked both actual visual states. Added regression assertions and observed failures before corrections. Final production suite: **24/24 passed**; unit suite **3/3 passed**; typecheck/build passed; audit **zero vulnerabilities**; diff check passed. No public deployment, commit or push.

Impeccable detector reported one advisory: incumbent Instrument Sans is widely used. Retained the approved reference-aligned lettering rather than introducing another unrequested visual redesign. Upstream `use client` bundler warnings remain non-fatal in this client-only Vite app. No physical-device or screen-reader certification.
