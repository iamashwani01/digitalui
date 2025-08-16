# Color Game (Demo — no real money)

Full-stack provably-fair color betting game. Demo only — no real money.

## Stack
- Frontend: React + TypeScript (Vite), Tailwind, React Router, Zustand, React Query
- Backend: Node.js + TypeScript (Express), Zod, Prisma ORM, JWT auth
- DB: PostgreSQL
- DevOps: Docker Compose, GitHub Actions CI

## Quick start (Docker)
1. Copy envs:
```
cp api/.env.example api/.env
cp web/.env.example web/.env
```
2. Build and run:
```
docker compose up --build
```
3. Open web: http://localhost:5173
4. API: http://localhost:4000/health

## Development (local)
- API
```
cd api
npm i
npm run prisma:generate
npm run dev
```
- Web
```
cd web
npm i
npm run dev
```

## Notes
- Provably fair: HMAC-SHA256(serverSeed, `${clientSeed}:${nonce}:${roundId}`)
- Batches of rounds commit a server seed hash and reveal after batch.
- This is a prototype. Add your region’s compliance, KYC/AML, payments, and legal review before any real-money use.
