import jwt from 'jsonwebtoken';
export function requireAuth(req, res, next) {
    const header = req.headers.authorization;
    if (!header)
        return res.status(401).json({ error: 'Unauthorized' });
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token)
        return res.status(401).json({ error: 'Unauthorized' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        req.auth = decoded;
        return next();
    }
    catch {
        return res.status(401).json({ error: 'Unauthorized' });
    }
}
export function requireAdmin(req, res, next) {
    const auth = req.auth;
    if (!auth)
        return res.status(401).json({ error: 'Unauthorized' });
    if (auth.role !== 'ADMIN')
        return res.status(403).json({ error: 'Forbidden' });
    return next();
}
