import { prisma } from '../../lib/prisma';
import type { OrderRepo, OrderRecord } from './orders';

export const prismaRepo: OrderRepo = {
  create: (o) => prisma.storeOrder.create({ data: o }) as Promise<OrderRecord>,
  findByRazorpayOrderId: (id) => prisma.storeOrder.findUnique({ where: { razorpayOrderId: id } }) as Promise<OrderRecord | null>,
  findByToken: (token) => prisma.storeOrder.findUnique({ where: { downloadToken: token } }) as Promise<OrderRecord | null>,
  async markPaidOnce(razorpayOrderId, paymentId, token, expiresAt, paidAt) {
    const r = await prisma.storeOrder.updateMany({
      where: { razorpayOrderId, status: { not: 'paid' } },
      data: { status: 'paid', paymentId, downloadToken: token, tokenExpiresAt: expiresAt, paidAt },
    });
    if (r.count !== 1) return null;
    return (await prisma.storeOrder.findUnique({ where: { razorpayOrderId } })) as OrderRecord | null;
  },
  async markNotified(id, patch) { await prisma.storeOrder.update({ where: { id }, data: patch }); },
  async incrementDownloadIfBelow(id, limit) {
    const r = await prisma.storeOrder.updateMany({ where: { id, downloadCount: { lt: limit } }, data: { downloadCount: { increment: 1 } } });
    return r.count === 1;
  },
  async rotateToken(id, token, expiresAt) {
    const r = await prisma.storeOrder.updateMany({ where: { id, status: 'paid', renewals: { lt: 3 } }, data: { downloadToken: token, tokenExpiresAt: expiresAt, downloadCount: 0, renewals: { increment: 1 } } });
    return r.count === 1 ? ((await prisma.storeOrder.findUnique({ where: { id } })) as OrderRecord | null) : null;
  },
  async findPaidForResend(ref) {
    return (await prisma.storeOrder.findFirst({ where: { status: 'paid', OR: [{ razorpayOrderId: ref }, { id: ref }] } })) as OrderRecord | null;
  },
};
