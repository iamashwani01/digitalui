import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAdmin, requireAuth } from '../middleware/auth';
const router = Router();
router.use(requireAuth, requireAdmin);
router.get('/users', async (_req, res) => {
    const users = await prisma.user.findMany({ take: 100, orderBy: { createdAt: 'desc' }, include: { wallet: true } });
    res.json(users);
});
const configSchema = z.object({
    colors: z.array(z.object({ name: z.string(), payout: z.number().positive() })).min(2),
    roundIntervalSeconds: z.number().int().min(5).max(300),
    maxBet: z.number().int().positive(),
});
router.post('/config', async (req, res) => {
    const parsed = configSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    await prisma.setting.upsert({ where: { key: 'gameConfig' }, update: { valueJSON: parsed.data }, create: { key: 'gameConfig', valueJSON: parsed.data } });
    res.json({ ok: true });
});
const rotateSchema = z.object({ newServerSeed: z.string().min(16) });
router.post('/seeds/rotate', async (req, res) => {
    const parsed = rotateSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    await globalThis.__seedManager__.rotateTo(parsed.data.newServerSeed);
    process.env.__ACTIVE_SERVER_SEED__ = globalThis.__seedManager__.activeSeed;
    res.json({ currentHash: globalThis.__seedManager__.activeHash });
});
export default router;
