# Mentora — Vercel Ready

This package uses Vercel Functions + Neon Postgres for persistent accounts, login sessions, users, mentors, credits and admin data.

## Deploy
1. Import this folder into Vercel.
2. In the Vercel project, add the Neon integration from Marketplace (free plans are available).
3. Neon will provide `DATABASE_URL`.
4. Deploy. The database tables initialize automatically on the first API request.

Optional environment variables:
- `ADMIN_USER` — defaults to `ahmedXUY`
- `ADMIN_HASH` and `ADMIN_SALT` — optional overrides for the built-in admin credential hash.
- The public Login page never displays the admin username.

Do not open the HTML files directly from disk. On Vercel, use the deployed URL.
