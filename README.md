# PM Skill Gap landing page

Next.js 15 + TypeScript, static export.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

Deploy `out/` to any static host (Vercel, Netlify, S3). Instruction file and Claude Skill zip are in `public/`.

## Deploy on Vercel

1. In Vercel, click **Add New → Project** and import this repo.
2. Keep the defaults (framework: Next.js) and click **Deploy**.
3. Every push to `main` redeploys.

## Update the instructions

Edit `public/pm-skill-gap-instructions.md`, copy it to `public/pm-skill-gap-instructions.txt`, and bump `VERSION` in `app/page.tsx`.
