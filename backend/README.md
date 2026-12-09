# Tanvika backend

## Setup

1. Run `npm install` in this directory.
2. Copy `.env.example` to `.env`, set `MONGODB_URI`, and set `JWT_SECRET` to a random secret of at least 32 bytes (generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`).
3. Start the API with `npm run dev` or `npm start`.

The backend loads this directory's `.env` file even when its start command is run from another working directory.

The server listens on port `5000` by default. Override it with `PORT`.

## Authentication and roles

- `POST /api/auth/login` - sign in with `{ "email": "...", "password": "..." }`
- `POST /api/auth/logout` - revoke the current session and clear its cookie
- `GET /api/auth/me` - return the signed-in user's profile
- `GET /api/users` - list users (admin only)
- `POST /api/users` - create a user (admin only); accepts `email`, `password`, and optional `role` (`user` or `admin`)

There is no public signup. Create the first admin interactively with `npm run create-admin`; subsequent users can be created by an admin. Passwords must be at least 12 characters and are hashed before storage. Authentication uses short-lived, HTTP-only, same-site cookies and server-side sessions. Set `CLIENT_ORIGIN` to the frontend origin when deployed.

## Health check

`GET /api/health` returns the API status.

## Structure

- `src/config/` - environment and database configuration
- `src/controllers/` - request handlers
- `src/middleware/` - shared request and error middleware
- `src/models/` - Mongoose models
- `src/routes/` - API route definitions
- `src/services/` - business logic
- `src/utils/` - shared utilities
- `src/validators/` - request validation
