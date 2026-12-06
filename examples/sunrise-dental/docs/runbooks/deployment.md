# Runbook — deploy and roll back

Written for whoever owns the app at Sunrise Dental (Arjun from handover). Everything runs in Sunrise Dental's AWS account, region `ap-south-1`.

## What gets deployed
One Docker image (`Dockerfile`), used by two ECS services:

| ECS service | Command | What it does |
|---|---|---|
| TODO: web service name | `pnpm start` (image default) | Web app + API behind the load balancer |
| TODO: worker service name | `pnpm worker` (command override in task definition) | Sends WhatsApp reminders |

Database: RDS Postgres (TODO: instance identifier). Secrets: SSM Parameter Store (see `docs/ENVIRONMENT.md`).

Fill these in once and the commands below can be copy-pasted:
```bash
export AWS_REGION=ap-south-1
export ACCOUNT_ID=TODO            # Sunrise Dental AWS account ID
export ECR_REPO=TODO              # e.g. sunrise-booking
export CLUSTER=TODO               # ECS cluster name
export WEB_SERVICE=TODO
export WORKER_SERVICE=TODO
export MIGRATE_TASK_DEF=TODO      # task definition family used for one-off migrations
export SUBNETS=TODO               # private subnet IDs, comma-separated
export SECURITY_GROUP=TODO        # SG that can reach RDS
```
TODO: if deploys run from CI (GitHub Actions or similar), link the workflow here and treat the manual steps as the fallback.

> **Before the first deploy by Sunrise:** `Dockerfile` runs `pnpm start`, but `package.json` has no `start` script, and `--frozen-lockfile` needs `pnpm-lock.yaml` committed. TODO: confirm both are fixed in the repo (add `"start": "next start"`; commit the lockfile). Also add a `.dockerignore` so `.env*` files and `node_modules` are never copied into the image.

## Pre-deploy checklist
- [ ] `pnpm exec tsc --noEmit && pnpm test` pass on the commit you're deploying.
- [ ] `CHANGELOG.md` updated; you know which migrations are new (`git diff` on the migrations folder).
- [ ] New env vars already exist in SSM **and** in both task definitions.
- [ ] A new migration is backward compatible (old code keeps working after it runs) — required for rollback.
- [ ] Avoid clinic peak hours. TODO: agree a deploy window with Priya.

## Normal deploy
1. **Build and push the image**, tagged with the git commit:
   ```bash
   TAG=$(git rev-parse --short HEAD)
   aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com
   docker build --platform linux/amd64 -t $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO:$TAG .
   docker push $ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO:$TAG
   ```
   TODO: verify the platform (use `linux/arm64` if the tasks run on Graviton).
2. **Take an RDS snapshot** if this release has migrations:
   ```bash
   aws rds create-db-snapshot --db-instance-identifier TODO --db-snapshot-identifier pre-deploy-$TAG
   ```
3. **Run migrations** as a one-off ECS task with the new image (register a new revision of `$MIGRATE_TASK_DEF` pointing at `:$TAG`, command `pnpm db:migrate`):
   ```bash
   aws ecs run-task --cluster $CLUSTER --launch-type FARGATE --task-definition $MIGRATE_TASK_DEF \
     --network-configuration "awsvpcConfiguration={subnets=[$SUBNETS],securityGroups=[$SECURITY_GROUP]}"
   ```
   Wait for it to stop and check exit code 0 and the logs in CloudWatch. TODO: confirm how migrations are run today and replace this step if different.
4. **Update both services** to new task definition revisions that use `:$TAG` (ECS console: *Update service → new revision*, or):
   ```bash
   aws ecs update-service --cluster $CLUSTER --service $WEB_SERVICE --task-definition <web-family>:<new-revision>
   aws ecs update-service --cluster $CLUSTER --service $WORKER_SERVICE --task-definition <worker-family>:<new-revision>
   aws ecs wait services-stable --cluster $CLUSTER --services $WEB_SERVICE $WORKER_SERVICE
   ```
   If only an SSM value changed, no new image is needed: `aws ecs update-service --cluster $CLUSTER --service <name> --force-new-deployment` for both services.

## Post-deploy verification (5 minutes)
- [ ] Open the booking site (TODO: production URL); load the slots for one clinic.
- [ ] Make a test booking on a test patient number (TODO: agree a test number and a "test clinic"/slot with Priya), check the WhatsApp confirmation arrives, then cancel it.
- [ ] Worker logs in CloudWatch show it running with no errors (TODO: log group names).
- [ ] No spike in 5xx on the load balancer.

## Rollback
App only (no migration, or a backward-compatible one):
1. Update both services back to the **previous task definition revisions** (ECS console → service → *Update* → pick the previous revision), or `aws ecs update-service ... --task-definition <family>:<previous-revision>`.
2. `aws ecs wait services-stable ...`, then run the post-deploy checks.

Do **not** roll the database back by default — old code should still work with the new schema (that's why migrations must be backward compatible).

## If a migration fails
1. Don't update the services — the old code is still running and serving bookings.
2. Read the migration task's CloudWatch logs. Drizzle applies migrations in order; check which ones were recorded in the migrations table (TODO: verify table name, Drizzle default is `__drizzle_migrations` in the `drizzle` schema).
3. Fix forward with a **new** migration; never edit one that has been applied anywhere.
4. Only if data was damaged: restore the pre-deploy snapshot to a **new** RDS instance, check it, then point `DATABASE_URL` in SSM at it and force-redeploy both services. Bookings made since the snapshot will be lost — tell Priya before doing this.
