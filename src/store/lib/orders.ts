import crypto from 'node:crypto';
import { getProduct, resolveFileKeys } from '../data/products';
import { STORE } from '../config';
import { checkDownloadAccess, downloadLimit } from './access';

export type OrderRecord = {
  id: string; razorpayOrderId: string; paymentId: string | null; productId: string; productTitle: string;
  name: string; email: string; phone: string; amount: number; status: string;
  downloadToken: string | null; tokenExpiresAt: Date | null; downloadCount: number; renewals: number;
  emailSentAt: Date | null; whatsappSentAt: Date | null; paidAt: Date | null; createdAt: Date;
};

/** Storage abstraction so fulfilment logic is testable without a database. */
export interface OrderRepo {
  create(o: Pick<OrderRecord, 'razorpayOrderId' | 'productId' | 'productTitle' | 'name' | 'email' | 'phone' | 'amount'>): Promise<OrderRecord>;
  findByRazorpayOrderId(id: string): Promise<OrderRecord | null>;
  findByToken(token: string): Promise<OrderRecord | null>;
  /** Atomic: flips created→paid exactly once. Returns the updated order, or null if it was already paid. */
  markPaidOnce(razorpayOrderId: string, paymentId: string, token: string, expiresAt: Date, paidAt: Date): Promise<OrderRecord | null>;
  markNotified(id: string, patch: { emailSentAt?: Date; whatsappSentAt?: Date }): Promise<void>;
  /** Atomic: increments only while downloadCount < limit. */
  incrementDownloadIfBelow(id: string, limit: number): Promise<boolean>;
  rotateToken(id: string, token: string, expiresAt: Date): Promise<OrderRecord | null>;
  findPaidForResend(orderRef: string): Promise<OrderRecord | null>;
}

export type Notifier = { deliver(order: OrderRecord, downloadUrl: string): Promise<{ email: boolean; whatsapp: boolean }> };

export const newToken = () => crypto.randomBytes(32).toString('base64url');
export const tokenExpiry = (from: Date) => new Date(from.getTime() + STORE.tokenTtlDays * 864e5);
export const downloadUrl = (token: string) => `${STORE.siteUrl}/download/${token}`;

export type FulfilResult = { found: boolean; firstTime: boolean; order: OrderRecord | null };

/**
 * Called by BOTH the client verify route and the webhook. Idempotent: only the first
 * caller flips the order to paid and triggers delivery; later callers get firstTime=false.
 */
export async function fulfilOrder(repo: OrderRepo, notifier: Notifier, razorpayOrderId: string, paymentId: string, now = new Date()): Promise<FulfilResult> {
  const existing = await repo.findByRazorpayOrderId(razorpayOrderId);
  if (!existing) return { found: false, firstTime: false, order: null };
  const claimed = await repo.markPaidOnce(razorpayOrderId, paymentId, newToken(), tokenExpiry(now), now);
  if (!claimed) return { found: true, firstTime: false, order: await repo.findByRazorpayOrderId(razorpayOrderId) };

  // Fire every channel in parallel; one failing never blocks the others.
  try {
    const r = await notifier.deliver(claimed, downloadUrl(claimed.downloadToken!));
    await repo.markNotified(claimed.id, { ...(r.email ? { emailSentAt: new Date() } : {}), ...(r.whatsapp ? { whatsappSentAt: new Date() } : {}) });
  } catch (e) {
    console.error('[store] delivery error', claimed.id, e);
  }
  return { found: true, firstTime: true, order: claimed };
}

/** Files a customer may download for an order (bundles unlock all included products' files). */
export function orderFileKeys(productId: string): string[] {
  const p = getProduct(productId);
  return p ? resolveFileKeys(p) : [];
}

export function accessFor(order: OrderRecord, now = new Date()) {
  const files = orderFileKeys(order.productId);
  return { files, result: checkDownloadAccess(order, files.length, STORE.maxDownloadsPerFile, now), limit: downloadLimit(files.length, STORE.maxDownloadsPerFile) };
}
