# Production deployment: Own Your Resume UI

The UI is a Vite/React static site deployed independently to Cloudflare Pages.
The Express API is deployed to Render, and PostgreSQL is hosted by Supabase.

## Accounts and GitHub connection

You need GitHub access to this frontend repository and a Cloudflare account.
In Cloudflare, choose **Workers & Pages → Create → Pages → Connect to Git**,
authorize GitHub, and select this frontend repository.

Configure:

| Pages setting | Value |
| --- | --- |
| Project name | `own-your-resume` |
| Production branch | `main` |
| Root directory | `/` (repository root; leave the subdirectory field blank if the dashboard uses blank for root) |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |

Cloudflare Pages automatically creates preview deployments for non-production
branches and production deployments for pushes to `main`. No GitHub Actions
workflow is required.

## Environment variables

Add this Pages **production** build variable:

| Variable | Value |
| --- | --- |
| `VITE_API_BASE_URL` | The deployed API base including `/api/v1`, e.g. `https://own-your-resume-api.onrender.com/api/v1`. |

Set the same variable for Preview deployments only if previews should use a
non-production API. Do not put secrets in `VITE_` variables: Vite embeds them
in public JavaScript. The frontend build fails if `VITE_API_BASE_URL` is
missing.

For local development, copy `.env.example` to `.env`; its localhost URL is
only for the local backend. The legacy `VITE_API_URL` name remains a runtime
fallback for compatibility, but new builds should use `VITE_API_BASE_URL`.

## SPA fallback and assets

The app handles its routes in the existing React entry point and does not use
React Router. No `_redirects` rule is needed: Cloudflare Pages automatically
serves the SPA entry point for paths that do not match a static file when the
deployment has no top-level `404.html`. Keep a top-level `404.html` out of the
published `dist` directory unless you intentionally want to disable that
fallback. Static assets are built relative to the site root.

## Automatic deployments, verification, and rollback

1. Push a commit to the frontend repository's `main` branch.
2. In Cloudflare Pages, inspect the build log and wait for a successful
   production deployment.
3. Open the production URL and verify direct loading of `/login` and
   `/registration`.
4. Verify the browser calls the configured HTTPS API host (not localhost), and
   test registration, login, page-reload session refresh, resume create/edit/
   delete, account data isolation, and logout.
5. Generate and download a PDF in a real browser. PDF rendering is client-side
   through the existing `html2canvas`/`jsPDF` implementation.
6. If the deployment fails, use Cloudflare Pages deployment history to roll
   back to the last healthy deployment. Check that the restored build's API
   URL still points to a compatible backend.

Cloudflare Pages build logs and deployment history are available from the
project dashboard. A production environment-variable change requires a new
build/deployment.

## Free-tier limitations and troubleshooting

Cloudflare Pages Free quotas and build limits are provider-controlled and can
change. The frontend is static and does not require a continuously running
server. The Render Free API may sleep between requests, and Supabase Free
projects may pause after inactivity; expect cold starts and verify the backend
health endpoint before diagnosing the UI.

- **API requests use localhost:** Set `VITE_API_BASE_URL` in the Cloudflare
  production environment and trigger a new deployment.
- **CORS failure:** The API's `FRONTEND_URL` must exactly match the deployed
  Pages origin.
- **Refresh cookie not sent:** Use HTTPS for both sites. The API sets
  HttpOnly/Secure cookies and credentialed CORS. A custom frontend and API
  hostname under the same registrable domain is recommended to reduce
  third-party-cookie restrictions.
- **A path returns 404 on reload:** Verify the deployment has no top-level
  `404.html`, then redeploy the `dist` output.
- **OAuth callback error:** The provider's authorized redirect URI must point
  to the deployed Render API callback, not the Pages URL. Keep OAuth client
  secrets only in Render environment variables.

Never put backend secrets, Supabase connection strings, OAuth client secrets,
or JWT secrets in this frontend repository's `.env`, Cloudflare variables, or
the generated browser bundle.
