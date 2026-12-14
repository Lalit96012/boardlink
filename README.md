# BoardLink

Next.js 15 + Tailwind (`web/`), Express API (`api/`), MongoDB 7.

    cp .env.example .env
    npm run dev      # Docker: web :3000, API :4000/health
    npm ci && npm run check   # lint, tests, build (no Docker)

Rebuild after dependency or config changes. The MongoDB setup is for local development only (no auth).
