import { getProduct, type Product } from '../data/products';

export class PriceTamperError extends Error {}
export class InvalidOrderError extends Error {}

export type OrderInput = { productId: unknown; name: unknown; email: unknown; phone: unknown; amount?: unknown; price?: unknown };

/**
 * The price ALWAYS comes from the server-side catalogue. If a client sends its own
 * amount/price and it differs, the request is rejected (tampering).
 */
export function buildOrderRequest(input: OrderInput): { product: Product; amountPaise: number; name: string; email: string; phone: string } {
  const product = typeof input.productId === 'string' ? getProduct(input.productId) : undefined;
  if (!product) throw new InvalidOrderError('Product not found.');
  const amountPaise = product.price * 100;
  for (const claimed of [input.amount, input.price]) {
    if (claimed !== undefined && claimed !== null && Number(claimed) !== amountPaise && Number(claimed) !== product.price) throw new PriceTamperError('Price mismatch.');
  }
  const name = String(input.name ?? '').trim();
  const email = String(input.email ?? '').trim().toLowerCase();
  const phone = String(input.phone ?? '').replace(/\D/g, '').slice(-10);
  if (name.length < 2 || name.length > 100) throw new InvalidOrderError('Invalid name.');
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) throw new InvalidOrderError('Invalid email.');
  if (!/^[6-9]\d{9}$/.test(phone)) throw new InvalidOrderError('Invalid WhatsApp number.');
  return { product, amountPaise, name, email, phone };
}
