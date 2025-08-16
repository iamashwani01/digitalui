import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';
const router = Router();
router.get('/', requireAuth, async (req, res) => {
    const auth = req.auth;
    const wallet = await prisma.wallet.findUnique({ where: { userId: auth.userId } });
    return res.json({ balance: wallet?.balance ?? 0 });
});
router.get('/ledger', requireAuth, async (req, res) => {
    const auth = req.auth;
    const cursor = req.query.cursor;
    const take = Math.min(Number(req.query.take || 25), 100);
    const where = { userId: auth.userId };
    const items = await prisma.transaction.findMany({
        where,
        take: take + 1,
        orderBy: { createdAt: 'desc' },
        cursor: cursor ? { id: cursor } : undefined,
    });
    const nextCursor = items.length > take ? items.pop().id : undefined;
    return res.json({ items, nextCursor });
});
const grantSchema = z.object({ userId: z.string().optional(), amount: z.number().int().positive() });
router.post('/grant-credits', requireAuth, async (req, res) => {
    const auth = req.auth;
    const parsed = grantSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { amount } = parsed.data;
    const userId = parsed.data.userId && auth.role === 'ADMIN' ? parsed.data.userId : auth.userId;
    const result = await prisma.$transaction(async (tx) => {
        const wallet = await tx.wallet.upsert({ where: { userId }, create: { userId, balance: 0 }, update: {} });
        const newBalance = wallet.balance + amount;
        await tx.wallet.update({ where: { userId }, data: { balance: newBalance } });
        const tr = await tx.transaction.create({ data: { userId, type: 'CREDIT_GRANT', amount, balanceAfter: newBalance } });
        return { balance: newBalance, transaction: tr };
    });
    return res.json(result);
});
export default router;
