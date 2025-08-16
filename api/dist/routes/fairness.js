import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { computeServerSeedHash, computeResultColor } from '../services/fairness';
const router = Router();
router.get('/seed-batch', async (_req, res) => {
    const current = await prisma.setting.findUnique({ where: { key: 'currentServerSeedHash' } });
    const history = await prisma.setting.findUnique({ where: { key: 'revealedSeeds' } });
    return res.json({ currentHash: current?.valueJSON ?? null, revealed: history?.valueJSON ?? [] });
});
const verifySchema = z.object({ serverSeed: z.string(), clientSeed: z.string(), nonce: z.number().int().nonnegative(), roundId: z.string(), colors: z.array(z.object({ name: z.string(), payout: z.number().positive() })) });
router.post('/verify', (req, res) => {
    const parsed = verifySchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { serverSeed, clientSeed, nonce, roundId, colors } = parsed.data;
    const color = computeResultColor(serverSeed, clientSeed, nonce, roundId, colors);
    const hash = computeServerSeedHash(serverSeed);
    return res.json({ color, serverSeedHash: hash });
});
export default router;
