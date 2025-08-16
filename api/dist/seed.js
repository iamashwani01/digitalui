import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { computeServerSeedHash } from './services/fairness';
const prisma = new PrismaClient();
async function main() {
    const adminEmail = 'admin@example.com';
    const admin = await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            email: adminEmail,
            username: 'admin',
            passwordHash: await bcrypt.hash('admin1234', 10),
            role: 'ADMIN',
            wallet: { create: {} },
        },
    });
    const gameConfig = { colors: [
            { name: 'Red', payout: 4 },
            { name: 'Green', payout: 4 },
            { name: 'Blue', payout: 4 },
            { name: 'Yellow', payout: 4 },
        ], roundIntervalSeconds: Number(process.env.ROUND_INTERVAL_SECONDS || 30), maxBet: 100000 };
    await prisma.setting.upsert({ where: { key: 'gameConfig' }, update: { valueJSON: gameConfig }, create: { key: 'gameConfig', valueJSON: gameConfig } });
    const currentHash = computeServerSeedHash(process.env.INITIAL_SERVER_SEED || 'demo_seed');
    await prisma.setting.upsert({ where: { key: 'currentServerSeedHash' }, update: { valueJSON: currentHash }, create: { key: 'currentServerSeedHash', valueJSON: currentHash } });
    console.log('Seeded admin and settings');
}
main().then(() => prisma.$disconnect())
    .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
