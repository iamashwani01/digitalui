import { computeServerSeedHash, computeResultColor } from '../services/fairness';
describe('fairness', () => {
    it('computes deterministic color', () => {
        const seed = 'server_seed';
        const hash = computeServerSeedHash(seed);
        expect(hash).toHaveLength(64);
        const colors = [
            { name: 'Red', payout: 4 },
            { name: 'Green', payout: 4 },
            { name: 'Blue', payout: 4 },
            { name: 'Yellow', payout: 4 },
        ];
        const c1 = computeResultColor(seed, 'client', 0, 'round1', colors);
        const c2 = computeResultColor(seed, 'client', 0, 'round1', colors);
        expect(c1).toBe(c2);
    });
});
