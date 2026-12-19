import crypto from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { verifyPaymentSignature, verifyWebhookSignature } from '../lib/razorpay';
import { buildOrderRequest, InvalidOrderError, PriceTamperError } from '../lib/pricing';
import { checkDownloadAccess } from '../lib/access';
import { fulfilOrder, type Notifier, type OrderRecord, type OrderRepo } from '../lib/orders';
import { presignGetUrl } from '../lib/s3sign';
import { PRODUCTS, getProduct, resolveFileKeys } from '../data/products';

const hmac = (secret: string, data: string) => crypto.createHmac('sha256', secret).update(data).digest('hex');

describe('Razorpay signatures', () => {
  const secret = 'test_secret';
  it('accepts a valid payment signature', () => {
    expect(verifyPaymentSignature('order_1', 'pay_1', hmac(secret, 'order_1|pay_1'), secret)).toBe(true);
  });
  it('rejects tampered / wrong / empty signatures', () => {
    expect(verifyPaymentSignature('order_1', 'pay_2', hmac(secret, 'order_1|pay_1'), secret)).toBe(false);
    expect(verifyPaymentSignature('order_1', 'pay_1', 'deadbeef', secret)).toBe(false);
    expect(verifyPaymentSignature('order_1', 'pay_1', hmac('other', 'order_1|pay_1'), secret)).toBe(false);
    expect(verifyPaymentSignature('order_1', 'pay_1', '', secret)).toBe(false);
    expect(verifyPaymentSignature('order_1', 'pay_1', hmac(secret, 'order_1|pay_1'), '')).toBe(false);
  });
  it('verifies webhook signature over the raw body', () => {
    const body = '{"event":"payment.captured"}';
    expect(verifyWebhookSignature(body, hmac('wh', body), 'wh')).toBe(true);
    expect(verifyWebhookSignature(body + ' ', hmac('wh', body), 'wh')).toBe(false);
    expect(verifyWebhookSignature(body, null, 'wh')).toBe(false);
    expect(verifyWebhookSignature(body, hmac('wh', body), '')).toBe(false);
  });
});

describe('Price tampering', () => {
  const base = { productId: 'gst-invoice-billing-excel-pack', name: 'Ravi Kumar', email: 'ravi@example.com', phone: '9876543210' };
  it('uses the server catalogue price (₹199 → 19900 paise)', () => {
    expect(buildOrderRequest(base).amountPaise).toBe(19900);
  });
  it('accepts a client amount only if it equals the real price', () => {
    expect(buildOrderRequest({ ...base, amount: 19900 }).amountPaise).toBe(19900);
  });
  it('rejects a lower client-supplied amount or price', () => {
    expect(() => buildOrderRequest({ ...base, amount: 100 })).toThrow(PriceTamperError);
    expect(() => buildOrderRequest({ ...base, price: 1 })).toThrow(PriceTamperError);
  });
  it('rejects unknown product and invalid contact details', () => {
    expect(() => buildOrderRequest({ ...base, productId: 'nope' })).toThrow(InvalidOrderError);
    expect(() => buildOrderRequest({ ...base, email: 'bad' })).toThrow(InvalidOrderError);
    expect(() => buildOrderRequest({ ...base, phone: '123' })).toThrow(InvalidOrderError);
  });
});

describe('Download token expiry & limits', () => {
  const now = new Date('2026-01-10T00:00:00Z');
  const paid = { status: 'paid', tokenExpiresAt: new Date('2026-01-17T00:00:00Z'), downloadCount: 0 };
  it('allows a fresh paid order', () => expect(checkDownloadAccess(paid, 1, 5, now)).toEqual({ ok: true }));
  it('blocks after expiry', () => expect(checkDownloadAccess(paid, 1, 5, new Date('2026-01-17T00:00:01Z'))).toEqual({ ok: false, reason: 'expired' }));
  it('blocks at the download limit (5 per file)', () => {
    expect(checkDownloadAccess({ ...paid, downloadCount: 4 }, 1, 5, now).ok).toBe(true);
    expect(checkDownloadAccess({ ...paid, downloadCount: 5 }, 1, 5, now)).toEqual({ ok: false, reason: 'limit' });
    expect(checkDownloadAccess({ ...paid, downloadCount: 5 }, 3, 5, now).ok).toBe(true); // bundle: 15 total
  });
  it('blocks unpaid orders', () => expect(checkDownloadAccess({ ...paid, status: 'created' }, 1, 5, now)).toEqual({ ok: false, reason: 'unpaid' }));
});

describe('Bundle unlock', () => {
  it('All-in-One bundle unlocks every product file in categories 1–5', () => {
    const b = getProduct('all-in-one-business-bundle')!;
    const keys = resolveFileKeys(b);
    const expected = PRODUCTS.filter((p) => ['billing-accounting', 'marketing-social', 'whatsapp-sales', 'ai-productivity', 'business-planning'].includes(p.category)).map((p) => p.fileKeys[0]);
    expect(expected).toHaveLength(26);
    expect(new Set(keys)).toEqual(new Set(expected));
  });
  it('Starter Combo unlocks exactly its 3 products; single products unlock their own file', () => {
    expect(resolveFileKeys(getProduct('starter-combo')!)).toHaveLength(3);
    expect(resolveFileKeys(getProduct('interview-question-bank')!)).toEqual(['products/interview-question-bank.zip']);
  });
  it('catalogue has 37 unique active products and bundle MRP is the honest sum', () => {
    expect(PRODUCTS).toHaveLength(37);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(37);
    expect(getProduct('starter-combo')!.mrp).toBe(199 + 399 + 199);
  });
});

// ── in-memory repo that mimics the atomic guarantees of the Prisma repo ──
function memRepo(): OrderRepo & { rows: OrderRecord[] } {
  const rows: OrderRecord[] = [];
  return {
    rows,
    async create(o) { const r = { ...o, id: 'o' + rows.length, paymentId: null, status: 'created', downloadToken: null, tokenExpiresAt: null, downloadCount: 0, renewals: 0, emailSentAt: null, whatsappSentAt: null, paidAt: null, createdAt: new Date() } as OrderRecord; rows.push(r); return r; },
    async findByRazorpayOrderId(id) { return rows.find((r) => r.razorpayOrderId === id) ?? null; },
    async findByToken(t) { return rows.find((r) => r.downloadToken === t) ?? null; },
    async markPaidOnce(id, pay, token, exp, at) { const r = rows.find((x) => x.razorpayOrderId === id); if (!r || r.status === 'paid') return null; Object.assign(r, { status: 'paid', paymentId: pay, downloadToken: token, tokenExpiresAt: exp, paidAt: at }); return { ...r }; },
    async markNotified(id, p) { Object.assign(rows.find((r) => r.id === id)!, p); },
    async incrementDownloadIfBelow(id, limit) { const r = rows.find((x) => x.id === id)!; if (r.downloadCount >= limit) return false; r.downloadCount++; return true; },
    async rotateToken() { return null; },
    async findPaidForResend() { return null; },
  };
}

describe('Webhook + callback idempotency', () => {
  it('delivers exactly once even when callback and webhook race (and webhook retries)', async () => {
    const repo = memRepo();
    await repo.create({ razorpayOrderId: 'order_X', productId: 'starter-combo', productTitle: 'Starter Combo', name: 'A', email: 'a@b.co', phone: '9876543210', amount: 59900 });
    const deliver = vi.fn(async () => ({ email: true, whatsapp: true }));
    const notifier: Notifier = { deliver };

    const results = await Promise.all([
      fulfilOrder(repo, notifier, 'order_X', 'pay_1'), // client verify callback
      fulfilOrder(repo, notifier, 'order_X', 'pay_1'), // webhook payment.captured
      fulfilOrder(repo, notifier, 'order_X', 'pay_1'), // webhook order.paid
    ]);
    await fulfilOrder(repo, notifier, 'order_X', 'pay_1'); // Razorpay retry later

    expect(deliver).toHaveBeenCalledTimes(1);
    expect(results.filter((r) => r.firstTime)).toHaveLength(1);
    const tokens = new Set(results.map((r) => r.order?.downloadToken));
    expect(tokens.size).toBe(1); // one token, not overwritten
    expect(repo.rows[0].emailSentAt).not.toBeNull();
  });

  it('a failing channel never blocks fulfilment', async () => {
    const repo = memRepo();
    await repo.create({ razorpayOrderId: 'order_Y', productId: 'starter-combo', productTitle: 'S', name: 'A', email: 'a@b.co', phone: '9876543210', amount: 59900 });
    const boom: Notifier = { deliver: async () => { throw new Error('smtp down'); } };
    const r = await fulfilOrder(repo, boom, 'order_Y', 'pay_2');
    expect(r.order?.status).toBe('paid');
    expect(r.order?.downloadToken).toBeTruthy();
  });

  it('unknown orders are ignored', async () => {
    const r = await fulfilOrder(memRepo(), { deliver: vi.fn() }, 'order_none', 'pay');
    expect(r.found).toBe(false);
  });
});

describe('SigV4 presign', () => {
  it('matches the AWS documented example signature', () => {
    const url = presignGetUrl({ host: 'examplebucket.s3.amazonaws.com', path: '/test.txt', region: 'us-east-1', accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY', expiresSec: 86400, now: new Date('2013-05-24T00:00:00Z') });
    expect(url).toContain('X-Amz-Signature=aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404');
  });
});
