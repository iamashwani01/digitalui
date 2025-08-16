import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/auth';
const router = Router();
const defaultColors = [
    { name: 'Red', payout: 4 },
    { name: 'Green', payout: 4 },
    { name: 'Blue', payout: 4 },
    { name: 'Yellow', payout: 4 },
];
async function getSettings() {
    const setting = await prisma.setting.findUnique({ where: { key: 'gameConfig' } });
    return setting?.valueJSON || { colors: defaultColors, roundIntervalSeconds: Number(process.env.ROUND_INTERVAL_SECONDS || 30), maxBet: 100000 };
}
router.get('/rounds/current', async (_req, res) => {
    const cfg = await getSettings();
    const now = new Date();
    let round = await prisma.round.findFirst({ where: { status: 'OPEN', closesAt: { gt: now } }, orderBy: { closesAt: 'asc' } });
    if (!round) {
        const opensAt = now;
        const closesAt = new Date(now.getTime() + cfg.roundIntervalSeconds * 1000);
        const currentHashSetting = await prisma.setting.findUnique({ where: { key: 'currentServerSeedHash' } });
        const serverSeedHash = currentHashSetting?.valueJSON || 'missing';
        round = await prisma.round.create({ data: { opensAt, closesAt, status: 'OPEN', serverSeedHash } });
    }
    res.json({ roundId: round.id, closesAt: round.closesAt, colors: cfg.colors, odds: cfg.colors.reduce((acc, c) => ({ ...acc, [c.name]: c.payout }), {}) });
});
const betSchema = z.object({ roundId: z.string(), stakes: z.array(z.object({ color: z.string(), amount: z.number().int().positive() })).min(1), clientSeed: z.string(), nonce: z.number().int().nonnegative() });
router.post('/bets', requireAuth, async (req, res) => {
    const parsed = betSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { roundId, stakes, clientSeed, nonce } = parsed.data;
    const auth = req.auth;
    const round = await prisma.round.findUnique({ where: { id: roundId } });
    if (!round || round.status !== 'OPEN' || round.closesAt <= new Date())
        return res.status(400).json({ error: 'Round closed' });
    const cfg = await getSettings();
    const colors = cfg.colors;
    const validColors = new Set(colors.map((c) => c.name));
    if (!stakes.every((s) => validColors.has(s.color)))
        return res.status(400).json({ error: 'Invalid color' });
    const total = stakes.reduce((sum, s) => sum + s.amount, 0);
    // get wallet
    const wallet = await prisma.wallet.findUnique({ where: { userId: auth.userId } });
    if (!wallet || wallet.balance < total)
        return res.status(400).json({ error: 'Insufficient balance' });
    // Lock balance and create bets
    const result = await prisma.$transaction(async (tx) => {
        let currentBalance = wallet.balance;
        const createdBets = [];
        for (const s of stakes) {
            currentBalance -= s.amount;
            await tx.transaction.create({ data: { userId: auth.userId, type: 'BET', amount: -s.amount, balanceAfter: currentBalance, meta: { color: s.color, roundId } } });
            const bet = await tx.bet.create({ data: { userId: auth.userId, roundId, color: s.color, amount: s.amount, payout: 0, clientSeed, nonce } });
            createdBets.push(bet);
        }
        await tx.wallet.update({ where: { userId: auth.userId }, data: { balance: currentBalance } });
        return { createdBets, balance: currentBalance };
    });
    return res.json(result);
});
router.get('/rounds/:id/result', async (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=2');
    const round = await prisma.round.findUnique({ where: { id: req.params.id } });
    if (!round)
        return res.status(404).json({ error: 'Not found' });
    const cfg = await getSettings();
    if (round.status !== 'SETTLED')
        return res.json({ color: round.resultColor ?? null, serverSeedHash: round.serverSeedHash, serverSeedRevealed: round.serverSeedRevealed });
    return res.json({ color: round.resultColor, serverSeedHash: round.serverSeedHash, serverSeedRevealed: true, revealedServerSeed: round.revealedServerSeed, odds: cfg.colors });
});
// Leaderboard stubs
router.get('/leaderboard/top-winners', async (_req, res) => {
    const rows = await prisma.$queryRawUnsafe(`SELECT "userId", SUM(CASE WHEN type='WIN' THEN amount ELSE 0 END) AS totalWins
		 FROM "Transaction" WHERE createdAt > now() - interval '7 days'
		 GROUP BY "userId" ORDER BY totalWins DESC LIMIT 20`);
    res.json(rows);
});
router.get('/history/my-bets', requireAuth, async (req, res) => {
    const auth = req.auth;
    const page = Math.max(1, Number(req.query.page || 1));
    const pageSize = Math.min(100, Number(req.query.pageSize || 20));
    const items = await prisma.bet.findMany({ where: { userId: auth.userId }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize });
    res.json({ items, page, pageSize });
});
export default router;
