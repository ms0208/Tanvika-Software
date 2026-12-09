# Tanvika public website

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL=http://localhost:5000/api`.
3. Start the backend and MongoDB using the instructions in `../backend/README.md`.
4. Run `npm run dev` and open `http://localhost:3000`.

The public website talks to the backend API only; it does not connect to MongoDB directly. Content such as services, industries, portfolio items, testimonials, and contact details comes from the API. Contact and project forms submit enquiries to the backend.

The Founding Leadership profiles and profile images are managed by an admin from Site settings in the admin panel. Uploaded JPEG, PNG, or WebP images are served by the backend; deployments must keep the backend's `uploads` directory on persistent storage. Other About page images remain part of the website's static assets.
