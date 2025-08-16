import crypto from 'crypto';
export function hmacSha256(key, message) {
    return crypto.createHmac('sha256', key).update(message).digest();
}
export function hmacHex(key, message) {
    return hmacSha256(key, message).toString('hex');
}
export function sha256Hex(message) {
    return crypto.createHash('sha256').update(message).digest('hex');
}
export function mapHashToIndex(hashHex, modulo) {
    // Use first 8 bytes for uniform 32-bit integer
    const slice = hashHex.slice(0, 8);
    const value = parseInt(slice, 16);
    return value % modulo;
}
