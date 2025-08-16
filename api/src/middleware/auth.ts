import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthClaims {
	userId: string
	role: 'USER' | 'ADMIN'
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
	const header = req.headers.authorization
	if (!header) return res.status(401).json({ error: 'Unauthorized' })
	const [scheme, token] = header.split(' ')
	if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Unauthorized' })
	try {
		const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET as string) as AuthClaims
		;(req as any).auth = decoded
		return next()
	} catch {
		return res.status(401).json({ error: 'Unauthorized' })
	}
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
	const auth = (req as any).auth as AuthClaims | undefined
	if (!auth) return res.status(401).json({ error: 'Unauthorized' })
	if (auth.role !== 'ADMIN') return res.status(403).json({ error: 'Forbidden' })
	return next()
}