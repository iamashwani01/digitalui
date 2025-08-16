import { Router } from 'express'
import { requireAuth } from '../middleware/auth'
import { prisma } from '../lib/prisma'

const router = Router()

router.get('/', requireAuth, async (req, res) => {
	const auth = (req as any).auth as { userId: string }
	const user = await prisma.user.findUnique({ where: { id: auth.userId }, include: { wallet: true } })
	if (!user) return res.status(404).json({ error: 'Not found' })
	return res.json({ id: user.id, email: user.email, username: user.username, role: user.role, country: user.country, balance: user.wallet?.balance ?? 0 })
})

router.get('/sessions', requireAuth, async (req, res) => {
	const auth = (req as any).auth as { userId: string }
	const sessions = await prisma.session.findMany({ where: { userId: auth.userId }, orderBy: { lastSeenAt: 'desc' }, take: 20 })
	res.json({ sessions })
})

export default router