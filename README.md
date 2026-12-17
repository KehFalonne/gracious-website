# Gracious University Public Website

This is the standalone public-facing website for Gracious University. The
Blackboard application remains in `../frontend`, and the Django API remains in
`../backend`.

## Local development

From this directory:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev -- --port 3001
```

Open `http://localhost:3001`. The default Blackboard link points to
`http://localhost:3000` and the public API defaults to `http://localhost:8000`.

Or run all local services from the workspace root with `docker compose up --build`.
The public site uses port 3001, Blackboard uses port 3000, and the API uses port
8000.

## Production environment

Set these when hosting the site:

| Variable | Example | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://gueduc.org` | Canonical and sitemap origin |
| `NEXT_PUBLIC_BLACKBOARD_URL` | `https://blackboard.gueduc.org` | Online Blackboard navigation |
| `NEXT_PUBLIC_API_URL` | `https://api.gueduc.org/api/v1` | Public programme and settings data |

The website and Blackboard can be deployed independently. No domain is required
for local development.
