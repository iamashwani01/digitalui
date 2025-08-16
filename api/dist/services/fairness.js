import { sha256Hex, hmacHex, mapHashToIndex } from '../lib/crypto';
export function computeServerSeedHash(serverSeed) {
    return sha256Hex(serverSeed);
}
export function computeResultColor(serverSeed, clientSeed, nonce, roundId, colors) {
    const message = `${clientSeed}:${nonce}:${roundId}`;
    const h = hmacHex(serverSeed, message);
    const idx = mapHashToIndex(h, colors.length);
    return colors[idx].name;
}
export function computeRoundColor(serverSeed, roundId, colors) {
    const h = hmacHex(serverSeed, roundId);
    const idx = mapHashToIndex(h, colors.length);
    return colors[idx].name;
}
