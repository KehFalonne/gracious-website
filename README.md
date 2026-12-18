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
| `NEXT_PUBLIC_SITE_URL` | `https://gueduc.me` | Canonical and sitemap origin |
| `NEXT_PUBLIC_BLACKBOARD_URL` | `https://blackboard.gueduc.me` | Online Blackboard navigation |
| `NEXT_PUBLIC_API_URL` | `https://api.gueduc.me/api/v1` | Public programme and settings data |

These are the proposed addresses for the new domain. Set the variables in the
hosting project's build environment. Next.js embeds public variables at build
time. The website can also read `INTERNAL_API_URL` at runtime when the API has
an internal address.

For a container deployment, build from this directory using
`Dockerfile.prod` and pass the three public variables as Docker build arguments.
The container listens on port 3000. The existing `Dockerfile` is for development.

The website and Blackboard can be deployed independently. No domain is required
for local development.

## Public data and branding

The landing page reads the institution name, platform name, logo, contact email,
tagline, and admissions information from the public settings API. Change the
platform name in Blackboard under **Admin → Settings → Institution** to update
the name shown in the website header and footer.

The settings and catalogue requests live in `src/features/settings/api` and
`src/features/catalogue/api`. They run on the server and are revalidated every
60 seconds. The landing page currently needs no React hooks for these requests.
