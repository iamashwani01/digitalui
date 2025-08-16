import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAdmin, requireAuth } from '../middleware/auth';
const router = Router();
router.use(requireAuth, requireAdmin);
function toCsv(rows) {
    if (!rows.length)
        return '';
    const headers = Object.keys(rows[0]);
    const lines = [headers.join(',')];
    for (const r of rows) {
        lines.push(headers.map((h) => JSON.stringify(r[h] ?? '')).join(','));
    }
    return lines.join('\n');
}
router.get('/users.csv', async (_req, res) => {
    const users = await prisma.user.findMany({ include: { wallet: true } });
    res.setHeader('Content-Type', 'text/csv');
    res.send(toCsv(users.map(u => ({ id: u.id, email: u.email, username: u.username, role: u.role, balance: u.wallet?.balance ?? 0, createdAt: u.createdAt.toISOString() }))));
});
router.get('/transactions.csv', async (_req, res) => {
    const tx = await prisma.transaction.findMany({ take: 5000 });
    res.setHeader('Content-Type', 'text/csv');
    res.send(toCsv(tx));
});
router.get('/rounds.csv', async (_req, res) => {
    const rounds = await prisma.round.findMany({ take: 5000 });
    res.setHeader('Content-Type', 'text/csv');
    res.send(toCsv(rounds));
});
router.get('/bets.csv', async (_req, res) => {
    const bets = await prisma.bet.findMany({ take: 5000 });
    res.setHeader('Content-Type', 'text/csv');
    res.send(toCsv(bets));
});
export default router;
