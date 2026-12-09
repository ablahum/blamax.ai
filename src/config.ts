export const WA_NUMBER = '6285161760413';

// Public n8n Chat Trigger webhook that powers the site chat widget
// (src/components/Chatbot.astro). Not a secret, but must be reachable.
// See README "Chat widget (n8n)" for the expected request/response shape.
export const N8N_CHAT_URL = 'https://lentera-1.app.n8n.cloud/webhook/e6c351a1-f4d8-4e13-b607-eac945c739b2';

export const SITE = {
  name: 'blaMax.ai',
  url: 'https://blamax.ai',
} as const;

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
