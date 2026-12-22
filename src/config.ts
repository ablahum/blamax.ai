export const WA_NUMBER = '6285161760413';
export const WA_DISPLAY = '+62 851-6176-0413';
export const EMAIL = 'mikirbareng.ai@gmail.com';

// Public n8n webhook that powers the site chat widget (Mikki).
// Override per environment with PUBLIC_N8N_CHAT_WEBHOOK.
// See README "Chat widget (n8n)" for the expected request/response shape.
export const N8N_CHAT_URL =
  import.meta.env.PUBLIC_N8N_CHAT_WEBHOOK ||
  'https://mikir.app.n8n.cloud/webhook/c3410963-1204-4687-98ee-06eeb7059864';

export const SITE = {
  name: 'Mikir.ai',
  legalName: 'PT Mikir Bareng Mesin',
  url: 'https://mikir.ai',
} as const;

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
