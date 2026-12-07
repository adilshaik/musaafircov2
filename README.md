This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Authentication & database setup

Sign-in uses Auth.js (Google OAuth + email/password, JWT sessions); users and bookings live in Neon Postgres. Copy `.env.example` to `.env` and fill it in.

1. **Google OAuth**: in Google Cloud Console configure the OAuth consent screen, then create an OAuth client ID of type "Web application". Add authorized redirect URIs `http://localhost:3000/api/auth/callback/google` and `https://<prod-domain>/api/auth/callback/google`. Copy the client ID and secret into `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`.
2. **Auth secret**: run `npx auth secret` (or generate any long random string) and set `AUTH_SECRET`.
3. **Database**: set `NEON_DB` to your Neon connection string, then run `npm run db:migrate` (idempotent).

Passwords are stored only as bcrypt hashes (cost 12). Bookings are requests (status `pending`) that staff confirm; they are not instant confirmations. Never commit `.env`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
