import { create } from 'zustand'
import { api, setAuthToken } from '../lib/api'

interface UserProfile { id: string; email: string; username: string; role: 'USER'|'ADMIN'; balance: number }
interface AuthState {
	tokens?: { accessToken: string; refreshToken: string }
	user?: UserProfile
	login: (email: string, password: string) => Promise<void>
	loadMe: () => Promise<void>
	logout: () => void
}

export const useAuth = create<AuthState>((set, get) => ({
	async login(email, password) {
		const r = await api.post('/auth/login', { email, password })
		set({ tokens: r.data })
		setAuthToken(r.data.accessToken)
		await get().loadMe()
	},
	async loadMe() {
		const r = await api.get('/me')
		set({ user: r.data })
	},
	logout() {
		set({ tokens: undefined, user: undefined })
		setAuthToken(undefined)
	},
}))