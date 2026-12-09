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

There is no public signup. Create the first admin interactively with `npm run create-admin`; subsequent users can be created by an admin. Passwords must be at least 12 characters and are hashed before storage. Authentication uses short-lived, HTTP-only, same-site cookies and server-side sessions. Set `CLIENT_ORIGIN` and `ADMIN_CLIENT_ORIGIN` to the public website and admin origins (respectively) for local and deployed environments.

## Initial services

Run `npm run seed-services` to add the website's five initial service entries to MongoDB. The command is safe to rerun: it does not replace existing service content, and publishes matching existing entries.

## Health check

`GET /api/health` returns the API status.

## Public website content

The public website reads published content from these endpoints:

- `GET /api/content/home` and `GET /api/content/about`
- `GET /api/services` and `GET /api/services/:slug`
- `GET /api/industries` and `GET /api/industries/:slug`
- `GET /api/portfolio` and `GET /api/portfolio/:slug`
- `GET /api/testimonials` and `GET /api/testimonials/:slug`
- `GET /api/contact-info`

Admins can create, edit, publish, and delete services, industries, portfolio items, and testimonials under `/api/admin/{services,industries,portfolio,testimonials}`. Page content is updated with `PUT /api/admin/content/:page` (`home` or `about`); company details use `PUT /api/admin/contact-info`. Founding Leadership profiles are managed in the admin panel's Site settings and saved in the About page content. Profile images can be uploaded before saving a profile using multipart form data with an `image` file field to `POST /api/admin/content/about/image`; the endpoint returns the image URL to include when the profile is saved. JPEG, PNG, and WebP files up to 5 MB are accepted, and uploads require an admin session. Uploaded files are served from `/uploads` and stored in `backend/uploads`, so deployments must provide persistent storage for that directory.

## Dashboard and enquiries

- `GET /api/admin/dashboard/stats` - database-backed counts, recent enquiries, and recent record activity.
- `GET /api/admin/enquiries` - searchable enquiries with an optional `status` filter.
- `GET /api/admin/enquiries/:id` - enquiry details.
- `PUT /api/admin/enquiries/:id` - update `status` and/or append an internal note.
- `DELETE /api/admin/enquiries/:id` - delete an enquiry.

Enquiry statuses are `New`, `Contacted`, `In Progress`, `Converted`, and `Closed`.

## Contact enquiries

- `POST /api/contact` - submit a public enquiry with `name`, `email`, `phone`, `service`, and `message`; `companyName` and `budget` are optional. Valid submissions are stored in MongoDB. Requests are limited to 10 per 15 minutes per client and duplicate submissions are rejected for 10 minutes.
- `GET /api/contact` - list enquiries newest first (admin authentication required).

## Structure

- `src/config/` - environment and database configuration
- `src/controllers/` - request handlers
- `src/middleware/` - shared request and error middleware
- `src/models/` - Mongoose models
- `src/routes/` - API route definitions
- `src/services/` - business logic
- `src/utils/` - shared utilities
- `src/validators/` - request validation
