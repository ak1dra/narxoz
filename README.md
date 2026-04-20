# Narxoz Military Department

Next.js 16 application for the Narxoz University military department website and admin panel.

## Local Development

1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL`, `ADMIN_PASSWORD`, and `AUTH_SECRET`.
3. Install dependencies with `npm install`.
4. For local development, keep `DATABASE_URL=file:./dev.db`.
5. Seed the database with `npm run seed`.
6. Start the app with `npm run dev`.

## Vercel Deployment

The project is configured for Vercel Node.js deployment.

Required environment variables:

```bash
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
ADMIN_PASSWORD=replace-with-a-strong-password
AUTH_SECRET=generate-a-real-secret-at-least-32-characters
```

Build behavior:

- `postinstall` generates both Prisma clients: local SQLite and production Postgres
- `npm run build` runs both client generations, `prisma migrate deploy` for Postgres, and `next build`

Recommended setup on Vercel:

1. Create a Postgres database such as Vercel Postgres, Neon, Supabase, or Railway Postgres.
2. Add the three environment variables above in the Vercel project settings.
3. Deploy without a custom build command so Vercel uses the repository `build` script.

## Notes

- Local development still uses SQLite from `dev.db`.
- Vercel should use Postgres because the filesystem is not suitable for a writable SQLite database.
- Prisma clients are generated during install/build, so CI and Vercel deployments do not depend on committed generated files.
