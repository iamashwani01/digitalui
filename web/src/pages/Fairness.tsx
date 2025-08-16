import { useState } from 'react'
import axios from 'axios'

type Color = { name: string; payout: number }

export default function Fairness() {
	const [serverSeed, setServerSeed] = useState('')
	const [clientSeed, setClientSeed] = useState('')
	const [nonce, setNonce] = useState(0)
	const [roundId, setRoundId] = useState('')
	const [colorsJson, setColorsJson] = useState('[{"name":"Red","payout":4},{"name":"Green","payout":4},{"name":"Blue","payout":4},{"name":"Yellow","payout":4}]')
	const [result, setResult] = useState<any>(null)

	async function verify() {
		const colors = JSON.parse(colorsJson) as Color[]
		const r = await axios.post('/api/fairness/verify', { serverSeed, clientSeed, nonce, roundId, colors })
		setResult(r.data)
	}

	return (
		<div className="card space-y-3">
			<div className="font-semibold">Verify Fairness</div>
			<div className="grid grid-cols-1 gap-3 md:grid-cols-2">
				<div>
					<label className="label">Server Seed (revealed)</label>
					<input className="input" value={serverSeed} onChange={(e) => setServerSeed(e.target.value)} />
				</div>
				<div>
					<label className="label">Client Seed</label>
					<input className="input" value={clientSeed} onChange={(e) => setClientSeed(e.target.value)} />
				</div>
				<div>
					<label className="label">Nonce</label>
					<input className="input" type="number" value={nonce} onChange={(e) => setNonce(parseInt(e.target.value || '0'))} />
				</div>
				<div>
					<label className="label">Round ID</label>
					<input className="input" value={roundId} onChange={(e) => setRoundId(e.target.value)} />
				</div>
				<div className="md:col-span-2">
					<label className="label">Colors (JSON)</label>
					<textarea className="input h-32" value={colorsJson} onChange={(e) => setColorsJson(e.target.value)} />
				</div>
			</div>
			<div>
				<button className="btn" onClick={verify}>Verify</button>
			</div>
			{result && (
				<div className="text-sm text-gray-300">Color: <b>{result.color}</b> • ServerSeedHash: <code className="text-xs">{result.serverSeedHash}</code></div>
			)}
		</div>
	)
}