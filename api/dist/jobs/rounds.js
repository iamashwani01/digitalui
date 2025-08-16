import { prisma } from '../lib/prisma';
import { computeRoundColor } from '../services/fairness';
let processing = false;
export function startRoundJob() {
    const intervalMs = 1000;
    setInterval(async () => {
        if (processing)
            return;
        processing = true;
        try {
            const now = new Date();
            const expired = await prisma.round.findMany({ where: { status: 'OPEN', closesAt: { lte: now } }, take: 5 });
            if (expired.length === 0)
                return;
            for (const round of expired) {
                await prisma.$transaction(async (tx) => {
                    const cfg = await tx.setting.findUnique({ where: { key: 'gameConfig' } });
                    const colors = (cfg?.valueJSON?.colors || [
                        { name: 'Red', payout: 4 },
                        { name: 'Green', payout: 4 },
                        { name: 'Blue', payout: 4 },
                        { name: 'Yellow', payout: 4 },
                    ]);
                    const color = computeRoundColor(process.env.__ACTIVE_SERVER_SEED__, round.id, colors);
                    const payoutMap = new Map(colors.map((c) => [c.name, c.payout]));
                    // Update round result
                    await tx.round.update({ where: { id: round.id }, data: { status: 'SETTLED', resultColor: color } });
                    // Settle bets
                    const bets = await tx.bet.findMany({ where: { roundId: round.id } });
                    for (const b of bets) {
                        const won = b.color === color;
                        const payout = won ? b.amount * (payoutMap.get(b.color) || 0) : 0;
                        await tx.bet.update({ where: { id: b.id }, data: { payout } });
                        if (payout > 0) {
                            const wallet = await tx.wallet.findUnique({ where: { userId: b.userId } });
                            const newBalance = (wallet?.balance || 0) + payout;
                            await tx.wallet.update({ where: { userId: b.userId }, data: { balance: newBalance } });
                            await tx.transaction.create({ data: { userId: b.userId, type: 'WIN', amount: payout, balanceAfter: newBalance, meta: { roundId: round.id, color } } });
                        }
                        else {
                            // Record loss marker (no balance change because deducted at bet time)
                            const wallet = await tx.wallet.findUnique({ where: { userId: b.userId } });
                            await tx.transaction.create({ data: { userId: b.userId, type: 'LOSS', amount: 0, balanceAfter: wallet?.balance || 0, meta: { roundId: round.id, color: b.color } } });
                        }
                    }
                });
                // Update seed manager batch counters
                await globalThis.__seedManager__.onRoundSettledAndMaybeRotate();
                // Sync process.env with active seed for next loop
                process.env.__ACTIVE_SERVER_SEED__ = globalThis.__seedManager__.activeSeed;
            }
        }
        catch (e) {
            // eslint-disable-next-line no-console
            console.error('round job error', e);
        }
        finally {
            processing = false;
        }
    }, intervalMs);
}
