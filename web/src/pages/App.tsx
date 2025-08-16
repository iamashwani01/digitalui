import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Lobby from './Lobby'
import History from './History'
import Leaderboard from './Leaderboard'
import Fairness from './Fairness'
import Profile from './Profile'
import Admin from './admin/Admin'
import Auth from './Auth'

export default function App() {
	return (
		<div className="min-h-screen">
			<header className="border-b border-gray-800">
				<div className="mx-auto flex max-w-6xl items-center justify-between p-4">
					<Link to="/" className="font-bold text-violet-400">Color Game</Link>
					<nav className="flex items-center gap-4 text-sm">
						<Link to="/history">History</Link>
						<Link to="/leaderboard">Leaderboard</Link>
						<Link to="/fairness">Verify Fairness</Link>
						<Link to="/profile">Profile</Link>
						<Link to="/admin">Admin</Link>
						<Link to="/auth">Login</Link>
					</nav>
				</div>
			</header>
			<main className="mx-auto max-w-6xl p-4">
				<Routes>
					<Route path="/" element={<Lobby />} />
					<Route path="/history" element={<History />} />
					<Route path="/leaderboard" element={<Leaderboard />} />
					<Route path="/fairness" element={<Fairness />} />
					<Route path="/profile" element={<Profile />} />
					<Route path="/admin/*" element={<Admin />} />
					<Route path="/auth" element={<Auth />} />
					<Route path="*" element={<Navigate to="/" />} />
				</Routes>
			</main>
			<footer className="border-t border-gray-800 p-4 text-center text-xs text-gray-400">
				Demo only — no real money.
			</footer>
		</div>
	)
}