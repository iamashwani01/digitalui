import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
const router = Router();
const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    username: z.string().min(3).max(20),
    ageConfirmed: z.boolean(),
});
router.post('/register', async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { email, password, username, ageConfirmed } = parsed.data;
    if (!ageConfirmed)
        return res.status(400).json({ error: 'Age not confirmed' });
    const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } });
    if (existing)
        return res.status(409).json({ error: 'Email or username already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { email, username, passwordHash, role: 'USER', wallet: { create: {} } } });
    return res.json({ id: user.id, email: user.email, username: user.username });
});
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});
function signTokens(userId, role) {
    const accessSecret = process.env.JWT_ACCESS_SECRET;
    const refreshSecret = process.env.JWT_REFRESH_SECRET;
    const accessToken = jwt.sign({ userId, role }, accessSecret, { expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m' });
    const refreshToken = jwt.sign({ userId, role }, refreshSecret, { expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d' });
    return { accessToken, refreshToken };
}
router.post('/login', async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
        return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok)
        return res.status(401).json({ error: 'Invalid credentials' });
    const tokens = signTokens(user.id, user.role);
    return res.json(tokens);
});
router.post('/refresh', async (req, res) => {
    const header = req.headers.authorization;
    if (!header)
        return res.status(401).json({ error: 'Unauthorized' });
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token)
        return res.status(401).json({ error: 'Unauthorized' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
        if (!user)
            return res.status(401).json({ error: 'Unauthorized' });
        const tokens = signTokens(user.id, user.role);
        return res.json(tokens);
    }
    catch {
        return res.status(401).json({ error: 'Unauthorized' });
    }
});
// Email verification stub
router.post('/verify-email', (req, res) => {
    return res.json({ ok: true, message: 'Email verification link would be sent here (stub).' });
});
// Password reset stub
const resetSchema = z.object({ email: z.string().email() });
router.post('/password/reset', (req, res) => {
    const parsed = resetSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    return res.json({ ok: true, message: 'Password reset email would be sent here (stub).' });
});
export default router;
