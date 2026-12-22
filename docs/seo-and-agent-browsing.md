# SEO, agent browsing and production verification

## Architecture

`npm run build` runs type checking, builds the client, server-renders the same `Landing` React tree and inserts it into the production HTML. No user-agent-dependent content, separate crawler page or runtime server is used. Client mounting enables the interactive experience. The initial static tree omits the canvas and provides complete comparison states; readable content and native disclosures remain available without JavaScript. A noscript notice explains preview limitations.

Canonical URL: https://philotheephilix.github.io/reactbits.dev-skill/ . Update canonical, social URLs, structured data, sitemap and llms resource URLs together if hosting changes. `public/social-card.png` is a locally rendered 1200×630 typographic share card, not a generated product screenshot.

## Discovery

- Descriptive title/description, canonical, author, Open Graph and Twitter metadata.
- JSON-LD WebSite, WebPage, SoftwareSourceCode and Person; no invented ratings, offers, usage statistics or affiliation. No FAQ rich-result promise.
- `sitemap.xml` includes the canonical HTML page, not fragment URLs or raw instruction files.
- `llms.txt` links real canonical resources; `llms-full.txt` is assembled from the current skill and references at build time. These are optional discovery conventions, not standards that guarantee agent ingestion or grant permissions.
- The build publishes `react-bits/SKILL.md` and its setup/selection references without a stale parallel catalog.
- Visible creator link to https://philotheephilix.in/ and contextual links to https://modelcontextprotocol.io/ and official shadcn documentation. Outbound references do not fabricate inbound backlinks.

**GitHub Pages limitation:** crawlers consult `/robots.txt` at the origin root, not `/reactbits.dev-skill/robots.txt`. This repository publishes the latter as an informational artifact. Effective origin-level robots rules must be maintained in the `philotheephilix.github.io` root-site repository or a custom-domain root deployment. Submit this sitemap in the property's Search Console separately. No remote site/configuration changes are included here.

## Marketing research

User-requested research agent inspected actual skill/site files and official React Bits MCP, shadcn MCP/CLI, Model Context Protocol and creator portfolio. Recommended product-first positioning, installation intent, native UI as a differentiator and separation of skill guidance from tool authorization. Revised hero, discovery, workflow, installation, showcase introduction and visible FAQ accordingly. Portfolio's older daily-sync/fixed-component-count claims were not reused. Search-intent suggestions are qualitative, not measured demand or ranking forecasts.

Sources: https://reactbits.dev/get-started/mcp , https://reactbits.dev/llms.txt , https://ui.shadcn.com/docs/mcp , https://ui.shadcn.com/docs/cli , https://modelcontextprotocol.io/introduction , https://philotheephilix.in/ .

## Verification

Browser coverage checks initial HTML, JavaScript-disabled installation, canonical URL, public resource responses, landmark/H1 structure, skip link focus, creator/MCP anchors and automated axe WCAG A/AA rules. Existing interaction, reduced motion, viewport and scroll tests remain required. Automated tests do not establish full WCAG conformance; physical assistive-technology and real-user evaluation remain separate.

No deployment, Search Console submission, external backlink edit or search-ranking claim is implied by a local build.

Local verification: production browser suite **62 passed, 1 intentionally skipped** mouse-only mobile check; unit suite **3 passed**; typecheck and client/static build passed, dependency audit found **0 vulnerabilities**, diff whitespace check passed. Automated axe scans covered the page, finished comparison, and each of the three specimen scenes at desktop/mobile/reduced-motion settings. Corrected visible/accessibility-name mismatches and static-journal/workspace contrast rather than suppressing rules. This is automated coverage, not certification.
