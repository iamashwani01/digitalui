import { Router } from 'express';
const router = Router();
router.get('/google', (_req, res) => {
    return res.json({ ok: true, message: 'Google OAuth would redirect here (stub).' });
});
export default router;
