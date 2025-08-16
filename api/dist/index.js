import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { v4 as uuidv4 } from 'uuid';
import { prisma } from './lib/prisma';
const app = express();
const logger = pino({ level: process.env.LOG_LEVEL || 'info' });
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(helmet());
app.use(pinoHttp({
    logger,
    genReqId: (req) => req.headers['x-request-id'] || uuidv4(),
}));
const limiter = rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60000),
    max: Number(process.env.RATE_LIMIT_MAX || 100),
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
});
// Routes
import authRouter from './routes/auth';
import meRouter from './routes/me';
import walletRouter from './routes/wallet';
import gameRouter from './routes/game';
import fairnessRouter from './routes/fairness';
import adminRouter from './routes/admin';
import adminExportsRouter from './routes/admin.exports';
import responsibleRouter from './routes/responsible';
import oauthRouter from './routes/oauth';
import { createSeedManager } from './services/seedManager';
import { startRoundJob } from './jobs/rounds';
// Initialize seed manager and expose active seed for job
// Note: active seed is kept in memory only for demo
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
globalThis.__seedManager__ = createSeedManager();
process.env.__ACTIVE_SERVER_SEED__ = globalThis.__seedManager__.activeSeed;
app.use('/auth', authRouter);
app.use('/oauth', oauthRouter);
app.use('/me', meRouter);
app.use('/wallet', walletRouter);
app.use('/game', gameRouter);
app.use('/fairness', fairnessRouter);
app.use('/responsible', responsibleRouter);
app.use('/admin', adminRouter);
app.use('/admin/exports', adminExportsRouter);
app.use((err, _req, res, _next) => {
    logger.error({ err }, 'Unhandled error');
    res.status(500).json({ error: 'Internal Server Error' });
});
const port = Number(process.env.PORT || 4000);
app.listen(port, async () => {
    logger.info({ port }, 'API listening');
    await globalThis.__seedManager__.ensureSettingsCommitted();
    startRoundJob();
});
export { prisma, logger };
