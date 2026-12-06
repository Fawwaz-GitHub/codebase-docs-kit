# Environment variables

`.env.example` lists the names; this file explains them. Locally, values go in `.env.local` (never committed). In AWS, values live in **SSM Parameter Store** and are injected into the ECS task definitions as `secrets`.

| Variable | Purpose | Required | Secret | Local value | Production source |
|---|---|---|---|---|---|
| `DATABASE_URL` | Postgres connection string | Yes | Yes | Your local DB | SSM `TODO: /sunrise-booking/prod/DATABASE_URL` (RDS) |
| `AUTH_SECRET` | Signs login sessions | Yes | Yes | Any long random string (`openssl rand -base64 32`) | SSM `TODO: /sunrise-booking/prod/AUTH_SECRET` |
| `MSG91_API_KEY` | Sends WhatsApp messages via MSG91 | Only when sending real messages | Yes | Leave empty | SSM `TODO: /sunrise-booking/prod/MSG91_API_KEY` |
| `MESSAGING_MODE` | `console` prints messages instead of sending | Yes | No | `console` | TODO: verify the value that sends real messages (e.g. `msg91`) |

TODO: confirm the exact SSM parameter paths and the KMS key used (`SecureString`), and whether staging uses its own set.

## Where values live
- **Production / staging:** SSM Parameter Store in Sunrise Dental's AWS account, region `ap-south-1`. Both ECS services (web and worker) read the same parameters.
- **Local:** `.env.local`. Never copy production values to a laptop.

## Changing or rotating a value
1. Update the parameter in SSM (`aws ssm put-parameter --name <path> --type SecureString --overwrite --value ...`).
2. ECS reads secrets only when a task starts — force a new deployment of **both** services (see `docs/runbooks/deployment.md`).
3. Rotating `AUTH_SECRET` logs every user out.
4. Rotating `MSG91_API_KEY`: create the new key in MSG91 first, update SSM, redeploy, then revoke the old key.

## Adding a variable
Add it to `.env.example`, this table, SSM in every environment, and the ECS task definition(s) — in the same PR/change.
