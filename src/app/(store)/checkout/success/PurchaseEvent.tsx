'use client';
import { useEffect } from 'react';

// Fires analytics Purchase once (only if GA4 / Meta Pixel are configured).
export default function PurchaseEvent({ orderId, value }: { orderId: string; value: number }) {
  useEffect(() => {
    const k = `sb_purchase_${orderId}`;
    if (sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, '1');
    const w = window as unknown as { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
    w.fbq?.('track', 'Purchase', { value, currency: 'INR' }, { eventID: orderId });
    w.gtag?.('event', 'purchase', { transaction_id: orderId, value, currency: 'INR' });
  }, [orderId, value]);
  return null;
}
