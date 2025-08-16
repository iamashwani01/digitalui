import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';
const router = Router();
const limitsSchema = z.object({ dailyLossLimit: z.number().int().nonnegative(), weeklyLossLimit: z.number().int().nonnegative() });
router.post('/limits', requireAuth, async (req, res) => {
    const parsed = limitsSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    // Store in settings per user for demo
    const auth = req.auth;
    await prisma.setting.upsert({ where: { key: `limits:${auth.userId}` }, update: { valueJSON: parsed.data }, create: { key: `limits:${auth.userId}`, valueJSON: parsed.data } });
    res.json({ ok: true });
});
const exclusionSchema = z.object({ hours: z.number().int().min(1).max(24 * 30), reason: z.string().optional() });
router.post('/self-exclude', requireAuth, async (req, res) => {
    const parsed = exclusionSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const auth = req.auth;
    const until = new Date(Date.now() + parsed.data.hours * 3600 * 1000);
    await prisma.selfExclusion.create({ data: { userId: auth.userId, until, reason: parsed.data.reason } });
    res.json({ ok: true, until });
});
export default router;
