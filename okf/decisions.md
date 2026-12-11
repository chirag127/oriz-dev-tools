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
- **Optional client-side AI**: Only 4 genuine runtime tasks offer `<AiAssist>` from `@chirag127/ai-settings` over `@chirag127/oz-ai`: plain-English-to-regex draft, plain-English-to-cron draft, SQL/error explanation, and Mermaid diagram drafting/fixing. No ads render on pages with AI panels. Every panel goes through the default oz-ai 3 chain (gpt4free auto first, then Pollinations, GrexLabs, on-device, own keys) at a per-feature privacy level from `lib/ai-features.ts` via `privacyFor`; SQL explain has a `no-log` floor because real queries and errors can hold customer data.
- **UI & Shell**: shadcn tokens on `@base-ui/react` primitives inside `@chirag127/layout` (`SiteShell`, non-sticky header, grouped sidebar, Ctrl+K Pagefind search, light/dark toggle, settings gear link to `https://oriz.in/settings/`).
- **Vendored kit packages**: `@chirag127/{layout 0.2.0,seo,oz-ai 3.0.0,ai-settings 0.2.0,consent,ads}` tarballs (plus auth, sync, telegram to match oriz-kit 83c9487) are vendored in `vendor/` with pnpm workspace override for `@chirag127/oz-ai` so offline/CI installs stay reproducible.
