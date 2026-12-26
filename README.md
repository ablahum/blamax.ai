# Mikir.ai v1 — company profile

Static marketing site for Mikir.ai version 1 (alternative design to `../mikir.ai`, which is version 2). Astro 7 + Tailwind 4, no client framework. Pure neo-brutalist design.

## Run

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Structure

- `src/config.ts` — WhatsApp number, email, site URL, `waLink()` helper, chat webhook
- `src/i18n/` — `en.ts` (source of truth, exports the `Dict` type), `id.ts` (must match it; `tsc --noEmit` enforces), `index.ts`
- `src/pages/index.astro` — Indonesian (`/`), `src/pages/en/index.astro` — English (`/en/`)
- `src/components/` — one component per section
- `src/styles/global.css` — pure neo-brutalist tokens and primitives (light paper default, dark via `[data-theme="dark"]`)

Light mode is the default; the theme toggle persists to `localStorage`.

## Content rules

- Brand, facts, services, and products match `../context/*.md` and Mikir.ai v2 (`../mikir.ai/src/data/*`). Only the design differs.
- Public facts only: no founder names, no internal division names, no legacy names, no prices or timelines, and all products are described as still in development.
- Service and category names stay in English in both locales.
- Case studies are hidden until real ones are publishable.

## Chat widget (n8n)

Both the hero chat card and the floating widget (`src/components/Chatbot.astro`) POST to the n8n webhook in `N8N_CHAT_URL` (`src/config.ts`). Set `PUBLIC_N8N_CHAT_WEBHOOK` to override it per environment. The default points to the same Mikki backend used by Mikir.ai v2.

Request body: `{ "message": string, "sessionId": string, "locale": "en" | "id" }` — keep `sessionId` as the session key if you add memory.
Response must contain one of `reply` / `output` / `text`. If the webhook fails, the widget falls back to the WhatsApp link. Enable rate limiting on the webhook (it is public).

## Licenses

- Marquee icons: [OpenMoji](https://openmoji.org), CC BY-SA 4.0 — see `public/icons/marquee/README.md`.
