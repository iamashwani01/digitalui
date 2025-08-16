import { sha256Hex, hmacHex, mapHashToIndex } from '../lib/crypto'

export type ColorOption = { name: string; payout: number }

export function computeServerSeedHash(serverSeed: string): string {
	return sha256Hex(serverSeed)
}

export function computeResultColor(
	serverSeed: string,
	clientSeed: string,
	nonce: number,
	roundId: string,
	colors: ColorOption[],
): string {
	const message = `${clientSeed}:${nonce}:${roundId}`
	const h = hmacHex(serverSeed, message)
	const idx = mapHashToIndex(h, colors.length)
	return colors[idx].name
}

export function computeRoundColor(serverSeed: string, roundId: string, colors: ColorOption[]): string {
	const h = hmacHex(serverSeed, roundId)
	const idx = mapHashToIndex(h, colors.length)
	return colors[idx].name
}