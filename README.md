# NeverFall Auth Demo (Educational)

Next.js demo project for invite-based registration flow and protected download page.

## Local run

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push repository to GitHub.
2. Import the repo in Vercel.
3. Framework preset: Next.js (auto-detected).
4. Build command: `npm run build`.
5. Output directory: leave default.

No env vars are required for this demo.

## Notes

- `lib/invites.js` generates exactly 1000 invite codes (`NF-XXXX-XXXX-XXXX`), including the provided base set and 994 generated codes.
- `public/NeverFall.jar` is a harmless placeholder file for download-flow testing.
- In-memory users array in `pages/api/register.js` resets on server restart; use DB for real projects.
