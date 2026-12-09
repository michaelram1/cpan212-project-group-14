# TripTally — M5: Authentication and Security

Group 14 · Yudesh Rameshwar (@michaelram1)

TripTally tracks trips, expenses and currency conversions. M5 adds accounts, MongoDB-backed sessions and owner-only changes.

## Run locally

Use Node.js 24. In `api`, run `npm install`, copy `.env.example` to `.env` and configure:

- `PORT`: 4000
- `MONGODB_URI`: your private MongoDB connection string (use a disposable development database for seeding)
- `FRANKFURTER_BASE_URL`: currency API base URL
- `SESSION_SECRET`: a random secret; generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
- `SEED_PASSWORD`: a locally chosen test password (8 characters minimum, 72 UTF-8 bytes maximum)
- `MONGODB_TEST_URI`: optional separate integration-test database

Run `npm run seed` (destructive: resets trips, expenses, users and sessions), then `npm run dev`. Seed accounts are `demo@example.test` and `other@example.test`, both using your local SEED_PASSWORD; each owns half of the sample trips.

In `web`, run `npm install`, copy `.env.example` to `.env.local`, set `EXPRESS_API_ORIGIN=http://localhost:4000`, then `npm run dev`. Open http://localhost:3000.

## Authentication and security

Register, login, logout and current-user endpoints use `/api/auth`. Passwords are hashed with bcryptjs; sessions use express-session and connect-mongo. Cookies are httpOnly, SameSite=Lax and Secure in production. Writes require login (401) and ownership (403). Helmet and a 20-attempt/15-minute authentication rate limit are enabled. Reads remain public. Never commit real environment files or cookie jars. Review repository history for leaked credentials and rotate any exposed values.

Trip list parameters: `currency`, `sort` (title, destination, startDate, budgetTotal, createdAt; prefix `-` for descending), `page`, `limit` (maximum 50).

## Tests

See `api/README.md` for curl tests. Run `npm test` in `api` and `npm run build` in `web`. Integration tests require a separate MongoDB test URI.

## AI use

no ai used