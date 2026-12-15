# TripTally

A full-stack travel budget tracker for planning trips, managing expenses, monitoring spending and converting currencies.

![Trip list](docs/screenshots/trips.png)
![Trip details](docs/screenshots/details.png)
![Expense tracking](docs/screenshots/expenses.png)

## Live Deployment

- Frontend (Vercel): https://triptally-teal.vercel.app/trips
- Backend (Render): https://triptally-api.onrender.com
- API example: https://triptally-api.onrender.com/api/trips
- Database: MongoDB Atlas
- Presentation: https://youtu.be/rYBIUypqxIw

## Developer

Group 14 — Yudesh Rameshwar ([@michaelram1](https://github.com/michaelram1))

Project development, frontend and API integration, database configuration, authentication and deployment.

## Technology Stack

Next.js 16, React, Node.js 24, Express 5, MongoDB Atlas, Mongoose, bcryptjs, express-session, connect-mongo, Frankfurter API, Vercel and Render.

## Features

- Registration, login and logout
- Create, view, edit and delete trips and expenses
- Owner-only modifications and input validation
- Currency filtering, sorting and pagination
- Foreign-currency expense conversion using Frankfurter

## Beyond the Checklist

The visual budget tracker displays total spending, remaining budget and budget utilization through a progress bar.

Developer: Yudesh Rameshwar.

## Test Account

- Email: demo@example.test
- Password: [REPLACE WITH WORKING DEDICATED DEMO PASSWORD]

## Local Setup

Requires Node.js 24 and a MongoDB database.

### Backend

```sh
cd api
npm install
```

Copy `api/.env.example` to `api/.env` and configure:

| Variable | Description |
| --- | --- |
| PORT | Local API port (4000) |
| MONGODB_URI | Private MongoDB connection string |
| SESSION_SECRET | Random session secret |
| FRANKFURTER_BASE_URL | https://api.frankfurter.dev |
| SEED_PASSWORD | Dedicated demo account password |
| MONGODB_TEST_URI | Optional isolated integration-test database |

```sh
npm run dev
```

To populate an empty development database, run `npm run seed` from `api/`. **This deletes and recreates existing data, users and sessions. Do not run it on a database containing data you want to keep.**

### Frontend

In a separate terminal from the repository root:

```sh
cd web
npm install
```

Create `web/.env.local` from `web/.env.example` and set:

```env
EXPRESS_API_ORIGIN=http://localhost:4000
```

```sh
npm run dev
```

Open http://localhost:3000.

## Security and Deployment

Passwords are hashed with bcryptjs. Authentication uses MongoDB-backed sessions and HTTP-only cookies, with Secure cookies and trust proxy enabled in production. The API enforces authentication, ownership checks, Helmet and rate limiting.

Database credentials and session secrets are configured in Render. The Vercel `EXPRESS_API_ORIGIN` variable points to the deployed Render API. Private environment files are excluded from Git.

Atlas network access: [CONFIRM ACTUAL ACCESS LIST CONFIGURATION]. If `0.0.0.0/0` is enabled, it permits connection attempts from any IP address and increases exposure. Database authentication and TLS still protect connections; app-specific least-privilege database permissions are recommended.

## Known Limitations

Render's free service may sleep after inactivity, causing a delay on the first request. Any additional known issues should be documented here.

## AI Use

no ai used