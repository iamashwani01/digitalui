import { useState } from 'react'
import axios from 'axios'

export default function Admin() {
	const [config, setConfig] = useState({
		colors: [
			{ name: 'Red', payout: 4 },
			{ name: 'Green', payout: 4 },
			{ name: 'Blue', payout: 4 },
			{ name: 'Yellow', payout: 4 },
		],
		roundIntervalSeconds: 30,
		maxBet: 100000,
	})
	const [seed, setSeed] = useState('')

	async function saveConfig() {
		await axios.post('/api/admin/config', config)
		alert('Saved')
	}
	async function rotateSeed() {
		if (!seed) return
		await axios.post('/api/admin/seeds/rotate', { newServerSeed: seed })
		alert('Rotated')
	}

	return (
		<div className="space-y-4">
			<div className="card space-y-3">
				<div className="font-semibold">Game Config</div>
				<div className="grid grid-cols-1 gap-3 md:grid-cols-3">
					<div>
						<label className="label">Round interval (s)</label>
						<input className="input" type="number" value={config.roundIntervalSeconds} onChange={(e) => setConfig((c) => ({ ...c, roundIntervalSeconds: parseInt(e.target.value || '0') }))} />
					</div>
					<div>
						<label className="label">Max bet</label>
						<input className="input" type="number" value={config.maxBet} onChange={(e) => setConfig((c) => ({ ...c, maxBet: parseInt(e.target.value || '0') }))} />
					</div>
				</div>
				<div className="text-sm text-gray-400">Colors are fixed in this demo. Edit in code if needed.</div>
				<div>
					<button className="btn" onClick={saveConfig}>Save</button>
				</div>
			</div>
			<div className="card space-y-3">
				<div className="font-semibold">Rotate Server Seed (commit new hash)</div>
				<input className="input" placeholder="New server seed" value={seed} onChange={(e) => setSeed(e.target.value)} />
				<button className="btn" onClick={rotateSeed}>Rotate</button>
				<div className="text-xs text-gray-400">The server stores only the hash for the active batch until reveal.</div>
			</div>
		</div>
	)
}