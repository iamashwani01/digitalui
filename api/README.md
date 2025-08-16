API service for Color Game.

Endpoints (selected):
- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- GET /me
- GET /wallet
- GET /wallet/ledger
- POST /wallet/grant-credits
- GET /game/rounds/current
- POST /game/bets
- GET /game/rounds/:id/result
- GET /fairness/seed-batch
- POST /fairness/verify
- Admin: /admin/*, /admin/exports/*

Dev:
- npm i
- npx prisma generate
- npm run dev