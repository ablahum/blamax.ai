# blaMax.ai — company profile

Static marketing site for the blaMax.ai agency. Astro 7 + Tailwind 4, no client framework.

## Run

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Structure

- `src/config.ts` — WhatsApp number, site URL, `waLink()` helper
- `src/i18n/` — `en.ts` (source of truth, exports the `Dict` type), `id.ts` (must match it; `tsc --noEmit` enforces), `index.ts`
- `src/pages/index.astro` — English (`/`), `src/pages/id/index.astro` — Indonesian (`/id/`)
- `src/components/` — one component per section
- `src/styles/global.css` — design tokens (dark default, light via `[data-theme="light"]`) + neo-brutalist primitives

Dark mode is the default; the toggle persists to `localStorage`.

## Chat widget (n8n)

The floating chat (`src/components/Chatbot.astro`) POSTs to an n8n webhook set in `N8N_CHAT_URL` (`src/config.ts`).

n8n workflow (one-time setup):

1. **Chat Trigger** (or Webhook, POST) — copy its production URL into `N8N_CHAT_URL`.
2. **AI Agent** — system prompt: blaMax.ai agency assistant; reply in the `locale` field (`en`/`id`).
3. **Respond to Webhook / Chat Trigger response**: JSON with the reply, e.g. `{{ JSON.stringify({ reply: $json.output }) }}`.

Request body: `{ "message": string, "sessionId": string, "locale": "en" | "id" }` — keep `sessionId` as the session key if you add memory.
Response must contain one of `reply` / `output` / `text`. If the webhook fails, the widget falls back to the WhatsApp link. Enable rate limiting on the webhook (it is public).

## Licenses

- Marquee icons: [OpenMoji](https://openmoji.org), CC BY-SA 4.0 — see `public/icons/marquee/README.md`.

## Before release — placeholders

- `[PLACEHOLDER]` case studies in `src/i18n/*.ts` (`cases`)
- `N8N_CHAT_URL` in `src/config.ts` — n8n chat webhook (widget falls back to WhatsApp until set)
- Product URLs / links for blaMax CRM and blaMax Leads
- OG image (`og:image` not set yet)
- Domain DNS for `blamax.ai` + hosting (static: Cloudflare Pages / Netlify)
