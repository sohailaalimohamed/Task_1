# CreatorHub production checklist

## Deployment details

- **Railway app URL:** Pending Railway project creation and deployment.
- **Railway PostgreSQL:** Pending service provisioning and `DATABASE_URL` / `DIRECT_URL` configuration.
- **Sentry DSN:** Not configured yet. Set `NEXT_PUBLIC_SENTRY_DSN` and `SENTRY_DSN` in Railway; do not commit either value.
- **Sentry source map upload:** Optional. Set `SENTRY_ORG`, `SENTRY_PROJECT`, and `SENTRY_AUTH_TOKEN` in Railway and GitHub Actions if readable source maps are required.
- **Railway migrations:** `scripts/railway-build.sh` runs `prisma migrate deploy` before `npm run build`.
- **Seed accounts:** Pending first production deployment; run `npm run db:seed` once against the Railway database.

> Railway currently deprecates `railway.toml` for new services. This file is included for the lab requirement. If Railway does not apply it to your service, set the build command to `bash ./scripts/railway-build.sh`, the start command to `bash ./scripts/railway-start.sh`, and the health check path to `/` in the service settings. Confirm the migration command appears in deployment logs.

## CI checklist

- [x] GitHub Actions workflow runs on pull requests.
- [x] Workflow ran and passed on GitHub for `lab-08-production` ([CI run](https://github.com/sohailaalimohamed/Task_1/actions/runs/48905903824)).

## Smoke test grid

| Check | Expected result | Status | Evidence |
| --- | --- | --- | --- |
| Open the Railway app URL over HTTPS | Homepage responds successfully | Pending deployment | Add Railway URL and response check |
| Open `/about` | About page responds successfully | Pending deployment | Add deployed route check |
| Open `/blog/first-post` | Article renders and displays its slug | Pending deployment | Add deployed route check |
| Open `/non-existent-url` | Custom 404 is shown | Pending deployment | Add deployed route check |
| Open `/dashboard` while signed out | Redirects to sign-in | Pending deployment | Add deployed route check |
| Review Railway deployment logs | `prisma migrate deploy` succeeds before build | Pending deployment | Add deployment ID/log confirmation |
| Sign in with a seeded test account | Test account can authenticate | Pending seed | Run `npm run db:seed` once on Railway |
| Trigger a controlled uncaught client error | Sentry issue and Session Replay appear | Pending Sentry DSN | Add Sentry issue/replay confirmation |

## Before submission

- [ ] Replace the Railway URL above with the live HTTPS URL.
- [ ] Confirm Sentry DSN variables are configured in Railway without recording their values here.
- [ ] Complete every smoke test row and attach concise evidence.
- [ ] Confirm the GitHub Actions check is green on the submitted PR.
- [ ] Keep `.env*`, database passwords, Auth.js secrets, and Sentry auth tokens out of Git.
