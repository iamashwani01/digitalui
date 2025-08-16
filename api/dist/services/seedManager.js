import crypto from 'crypto';
import { computeServerSeedHash } from './fairness';
import { prisma } from '../lib/prisma';
class SeedManager {
    constructor(initialSeed, batchSize) {
        this.activeSeed = initialSeed;
        this.activeHash = computeServerSeedHash(initialSeed);
        this.roundsInBatch = 0;
        this.batchSize = batchSize;
    }
    async ensureSettingsCommitted() {
        await prisma.setting.upsert({ where: { key: 'currentServerSeedHash' }, update: { valueJSON: this.activeHash }, create: { key: 'currentServerSeedHash', valueJSON: this.activeHash } });
    }
    async rotateTo(seed) {
        this.activeSeed = seed;
        this.activeHash = computeServerSeedHash(seed);
        this.roundsInBatch = 0;
        await this.ensureSettingsCommitted();
    }
    async onRoundSettledAndMaybeRotate() {
        this.roundsInBatch += 1;
        if (this.roundsInBatch >= this.batchSize) {
            // Reveal current seed for all rounds using this hash
            await prisma.round.updateMany({ where: { serverSeedHash: this.activeHash, serverSeedRevealed: false }, data: { serverSeedRevealed: true, revealedServerSeed: this.activeSeed } });
            const revealed = { hash: this.activeHash, seed: this.activeSeed, revealedAt: new Date().toISOString() };
            const existing = await prisma.setting.findUnique({ where: { key: 'revealedSeeds' } });
            const arr = existing?.valueJSON || [];
            await prisma.setting.upsert({ where: { key: 'revealedSeeds' }, update: { valueJSON: [...arr, revealed] }, create: { key: 'revealedSeeds', valueJSON: [revealed] } });
            // Generate a new seed and commit its hash
            const newSeed = crypto.randomBytes(32).toString('hex');
            await this.rotateTo(newSeed);
        }
    }
}
export function createSeedManager() {
    const initialSeed = process.env.INITIAL_SERVER_SEED || crypto.randomBytes(32).toString('hex');
    const batchSize = Number(process.env.BATCH_SIZE || 60);
    return new SeedManager(initialSeed, batchSize);
}
