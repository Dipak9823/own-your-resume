# Own Your Resume UI

The frontend uses Vite for development and production builds, and Vitest for
automated tests.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Cloudflare Pages setup, required
production environment variables, verification, and rollback instructions.

## Available scripts

- `npm start` starts the Vite development server at
  [http://localhost:5173](http://localhost:5173).
- `npm test` runs the frontend test suite once.
- `npm run build` type-checks the app and creates a production build in `dist`.
- `npm run preview` serves the production build locally.

## OAuth setup

Set `VITE_AUTH_API_URL` to the backend auth base URL; the local value in
`.env.example` is `http://localhost:4000/api/v1/auth`. The provider buttons
redirect to `GET /oauth/{provider}/start?flow=login|register`, where provider
is `google`, `linkedin`, or `facebook`. The backend handles provider callbacks,
authorization-code exchange, and returns a one-time login code to this app.
See the backend README for provider application credentials and redirect URI
setup. Keep provider secrets on the server, never in this React app. Values
prefixed with `VITE_` are embedded in the public frontend bundle and must never
contain secrets.

## Resume API setup

The editor uses the Express API for account sessions, templates, resume storage,
and export history. Start the backend and apply its database migrations/seeds,
then copy `.env.example` to `.env` in this frontend directory and set
`VITE_API_URL` to the backend API base (for example
`http://localhost:4000/api/v1`). Restart the Vite development server after
changing this value.

Register or sign in before creating a resume. The API access token is kept in
memory and refreshed through the backend's HttpOnly refresh-token cookie. The
editor loads the selected resume from the database and saves changes
automatically; the dashboard shows templates and the account's resumes page
supports opening, duplicating, and deleting saved resumes. PDF downloads remain
client-generated, while successful downloads are recorded in the account's
export history.

See the cross-app [validation coverage report](../own-your-resume-backend/VALIDATION_COVERAGE.md)
for endpoint and form coverage totals.

## Validation coverage

The login and registration forms validate on blur and submit, revalidate as
corrected, expose errors through accessible field descriptions, and map API
field errors back to the matching control. Resume editor fields apply the same
maximum lengths as the API, require at least 3 characters for a populated
resume name, validate contact email/LinkedIn/phone formats, and
use a shared month/year date-range control for project, work, and education dates.
Resume name, contact email, work organization/title,
and education institution/program are required when their sections or entries
are present; other fields remain optional so incomplete drafts can be saved.
Invalid values are explained inline or in the autosave status.

The frontend covers both HTML forms and all editable resume sections exposed by
the editor: personal/contact details, work history and tasks, education, skills,
projects, achievements, languages, and date ranges. See
`src/validation/auth.ts` and `src/validation/resume.ts` when adding or changing
client-side rules. Keep these rules aligned with the backend schemas; the two
apps are independently installed, so they intentionally mirror their rules
rather than sharing a package.

## Dependency security

Run `npm audit` regularly to check both application and build/test dependencies.
