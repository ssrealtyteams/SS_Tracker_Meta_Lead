import type { Notifier } from './orders';
import { sendEmailDownload } from './email';
import { sendWhatsAppDownload } from './whatsapp';

/** Email + WhatsApp in parallel; allSettled so one failing channel never blocks the other. */
export const liveNotifier: Notifier = {
  async deliver(order, link) {
    const [e, w] = await Promise.allSettled([sendEmailDownload(order, link), sendWhatsAppDownload(order.phone, order.name, link)]);
    return { email: e.status === 'fulfilled' && e.value.ok, whatsapp: w.status === 'fulfilled' && w.value.ok };
  },
};
