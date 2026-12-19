// Single place for store-wide settings. Override via env (NEXT_PUBLIC_*) without touching code.
export const STORE = {
  name: 'SikhoBusiness',
  tagline: 'Ready-made templates, kits & courses for Indian small businesses',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sikhobusiness.com').replace(/\/$/, ''),
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@sikhobusiness.com',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, ''), // e.g. 919876543210
  razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
  tokenTtlDays: Number(process.env.STORE_TOKEN_TTL_DAYS || 7),
  maxDownloadsPerFile: Number(process.env.STORE_MAX_DOWNLOADS || 5),
} as const;

export const whatsappLink = (text = 'Hi, mujhe SikhoBusiness ke products ke baare mein help chahiye.') =>
  STORE.whatsappNumber ? `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(text)}` : `mailto:${STORE.supportEmail}`;

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
