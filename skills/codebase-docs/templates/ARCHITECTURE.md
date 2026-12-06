# Architecture

```mermaid
flowchart LR
  U[User] --> A[App]
  A --> DB[(Database)]
  A --> X[External service]
```

## Components
- **<Component>** — <what it does, what it owns>
- **<Component>** — <...>

## Boundaries
<What may call what, e.g. "UI never imports from the db layer; only services touch the database.">

## Key flow: <most important user action>
1. <step>
2. <step>
3. <step>

## Async work
<Queues, workers, webhooks, scheduled jobs — or "none yet">

## Environments
<local → preview/staging → production; where each runs>
