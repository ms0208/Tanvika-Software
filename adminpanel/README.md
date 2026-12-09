# Tanvika admin dashboard

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL=http://localhost:5000/api`.
3. Start MongoDB and the backend using `../backend/README.md`.
4. Create the first admin account with `npm run create-admin` from `../backend`.
5. Run `npm run dev` and open `http://localhost:3000`. If the public website is already using that port, run `npm run dev -- --port 3001`.

The dashboard uses the backend's HTTP-only session cookie and never connects directly to MongoDB. Configure the backend's frontend/admin CORS origins to match the local or deployed application URLs.
