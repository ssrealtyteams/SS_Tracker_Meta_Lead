// Plug-in WhatsApp Business API client. Default payload follows the Meta Cloud API template format,
// which most providers (incl. Whatspify-style gateways) accept. Adjust buildBody() to your provider's docs.
export type WaResult = { ok: boolean; error?: string };

export const toE164India = (phone: string) => '91' + phone.replace(/\D/g, '').slice(-10);

export function buildBody(to: string, name: string, link: string) {
  return {
    messaging_product: 'whatsapp', to, type: 'template',
    template: {
      name: process.env.WHATSAPP_TEMPLATE_NAME, language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
      components: [{ type: 'body', parameters: [{ type: 'text', text: name }, { type: 'text', text: link }] }],
    },
  };
}

export async function sendWhatsAppDownload(phone: string, name: string, link: string, fetchImpl: typeof fetch = fetch): Promise<WaResult> {
  const url = process.env.WHATSAPP_API_URL, key = process.env.WHATSAPP_API_KEY;
  if (!url || !key || !process.env.WHATSAPP_TEMPLATE_NAME) return { ok: false, error: 'WhatsApp not configured' };
  let last = 'unknown';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetchImpl(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` }, body: JSON.stringify(buildBody(toE164India(phone), name, link)) });
      if (res.ok) return { ok: true };
      last = `HTTP ${res.status}`;
      if (res.status < 500 && res.status !== 429) break; // do not retry client errors
    } catch (e) { last = e instanceof Error ? e.message : String(e); }
    await new Promise((r) => setTimeout(r, 400 * attempt));
  }
  console.error('[store] whatsapp failed:', last);
  return { ok: false, error: last };
}
