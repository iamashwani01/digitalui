import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../store/auth'

type CurrentRound = { roundId: string; closesAt: string; colors: { name: string; payout: number }[]; odds: Record<string, number> }

export default function Lobby() {
	const [round, setRound] = useState<CurrentRound | null>(null)
	const [timeLeft, setTimeLeft] = useState<number>(0)
	const [stakes, setStakes] = useState<Record<string, number>>({})
	const [clientSeed, setClientSeed] = useState('user-seed')
	const [nonce, setNonce] = useState(0)
	const user = useAuth((s) => s.user)
	const loadMe = useAuth((s) => s.loadMe)

	useEffect(() => {
		axios.get('/api/game/rounds/current').then((r) => setRound(r.data))
	}, [])

	useEffect(() => {
		if (!round) return
		const end = new Date(round.closesAt).getTime()
		const id = setInterval(() => setTimeLeft(Math.max(0, Math.floor((end - Date.now()) / 1000))), 200)
		return () => clearInterval(id)
	}, [round])

	useEffect(() => { if (!user) loadMe().catch(() => {}) }, [])

	const total = useMemo(() => Object.values(stakes).reduce((a, b) => a + (b || 0), 0), [stakes])

	async function placeBets() {
		if (!round) return
		const entries = Object.entries(stakes).filter(([, amt]) => amt && amt > 0)
		if (!entries.length) return
		await axios.post('/api/game/bets', { roundId: round.roundId, stakes: entries.map(([color, amount]) => ({ color, amount })), clientSeed, nonce })
		setNonce((n) => n + 1)
	}

	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
			<div className="md:col-span-2 space-y-4">
				<div className="card flex items-center justify-between">
					<div>
						<div className="text-sm text-gray-400">Next round closes in</div>
						<div className="text-3xl font-bold">{timeLeft}s</div>
					</div>
					<div className="text-sm text-gray-400">Round: {round?.roundId.slice(0, 8)}</div>
				</div>
				<div className="card">
					<div className="mb-2 font-semibold">Place your bets</div>
					<div className="grid grid-cols-2 gap-3 md:grid-cols-4">
						{round?.colors.map((c) => (
							<div key={c.name} className="space-y-2">
								<div className="text-sm">{c.name} ×{c.payout}</div>
								<input className="input" type="number" min={0} value={stakes[c.name] || 0} onChange={(e) => setStakes((s) => ({ ...s, [c.name]: Number(e.target.value) }))} />
							</div>
						))}
					</div>
					<div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
						<div>
							<label className="label">Client seed</label>
							<input className="input" value={clientSeed} onChange={(e) => setClientSeed(e.target.value)} />
						</div>
						<div>
							<label className="label">Nonce</label>
							<input className="input" type="number" value={nonce} onChange={(e) => setNonce(parseInt(e.target.value || '0'))} />
						</div>
						<div className="flex items-end">
							<button className="btn w-full" disabled={!round || timeLeft === 0 || total === 0} onClick={placeBets}>Bet {total}</button>
						</div>
					</div>
				</div>
			</div>
			<div className="space-y-4">
				<div className="card">
					<div className="mb-2 font-semibold">Balance</div>
					<div className="text-3xl font-bold">{user ? user.balance : '—'}</div>
					<div className="mt-2 text-xs text-gray-400">Use Admin or API to grant credits.</div>
				</div>
				<div className="card">
					<div className="mb-2 font-semibold">Recent results</div>
					<div className="text-sm text-gray-400">TBD</div>
				</div>
			</div>
		</div>
	)
}