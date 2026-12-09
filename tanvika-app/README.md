# Tanvika public website

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL=http://localhost:5000/api`.
3. Start the backend and MongoDB using the instructions in `../backend/README.md`.
4. Run `npm run dev` and open `http://localhost:3000`.

The public website talks to the backend API only; it does not connect to MongoDB directly. Content such as services, industries, portfolio items, testimonials, and contact details comes from the API. Contact and project forms submit enquiries to the backend.

The CMS image fields accept a site-relative path or an HTTP(S) URL. Direct image uploads are not configured; a cloud storage provider and credentials are required before enabling uploads.
