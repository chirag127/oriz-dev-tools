---
type: Decision
description: Key library, AI and hosting decisions for oriz-dev-tools.
tags: [decisions, ai, ui]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

- **Deterministic first (round 21 swaps)**: JSON repair (`jsonrepair`), JSON Schema inference, regex token explainer, cron explain (`cronstrue`), SQL formatting (`sql-formatter`), cURL conversion, format conversion (`js-yaml`, `papaparse`, `fast-xml-parser`), color conversion (`culori`), hashing/HMAC/JWT verification (WebCrypto) and Mermaid rendering (`mermaid`, lazy-loaded) all run deterministically in the browser.
- **Optional client-side AI**: Only 4 genuine runtime tasks offer `<AiAssist>` from `@chirag127/ai-settings` over `@chirag127/oz-ai`: plain-English-to-regex draft, plain-English-to-cron draft, SQL/error explanation, and Mermaid diagram drafting/fixing. No ads render on pages with AI panels.
- **UI & Shell**: shadcn tokens on `@base-ui/react` primitives inside `@chirag127/layout` (`SiteShell`, non-sticky header, grouped sidebar, Ctrl+K Pagefind search, light/dark toggle, settings gear link to `https://oriz.in/settings/`).
- **Vendored kit packages**: `@chirag127/{layout,seo,oz-ai,ai-settings,consent,ads}` tarballs are vendored in `vendor/` with pnpm workspace override for `@chirag127/oz-ai` so offline/CI installs stay reproducible.
