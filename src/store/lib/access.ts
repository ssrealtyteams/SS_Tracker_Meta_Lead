export type AccessOrder = { status: string; tokenExpiresAt: Date | null; downloadCount: number };

export type AccessResult = { ok: true } | { ok: false; reason: 'unpaid' | 'expired' | 'limit' };

/** Token validity: must be paid, unexpired and under the download limit (maxPerFile × number of files). */
export function checkDownloadAccess(order: AccessOrder, fileCount: number, maxPerFile: number, now = new Date()): AccessResult {
  if (order.status !== 'paid') return { ok: false, reason: 'unpaid' };
  if (!order.tokenExpiresAt || order.tokenExpiresAt.getTime() <= now.getTime()) return { ok: false, reason: 'expired' };
  if (order.downloadCount >= Math.max(1, fileCount) * maxPerFile) return { ok: false, reason: 'limit' };
  return { ok: true };
}

export const downloadLimit = (fileCount: number, maxPerFile: number) => Math.max(1, fileCount) * maxPerFile;
