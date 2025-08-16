import { useState } from 'react'
import { useAuth } from '../store/auth'

export default function Auth() {
	const [email, setEmail] = useState('user@example.com')
	const [password, setPassword] = useState('password1234')
	const login = useAuth((s) => s.login)

	return (
		<div className="card max-w-sm">
			<div className="mb-2 font-semibold">Login</div>
			<div className="space-y-2">
				<input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
				<input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
				<button className="btn w-full" onClick={() => login(email, password)}>Login</button>
			</div>
		</div>
	)
}