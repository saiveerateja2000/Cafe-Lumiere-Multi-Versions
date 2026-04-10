# Cafe Lumiere v4.0 - Short Migration Plan

## Goal
Upgrade v3.0 to v4.0 with:
- React (Node.js build) frontend
- Python backend APIs (keep order-service and kitchen-service model)
- Nginx as frontend web server and reverse proxy
- AWS-ready conventions for later migration

## Planned Changes
1. Frontend stack migration
- Replace Flask-rendered frontend with a React app (Vite + React).
- Keep three UI routes: `/`, `/kitchen`, `/display`.
- Move current static JS logic into React components and shared API client.

2. Nginx integration
- Serve React static build from Nginx container.
- Add route rules:
  - `/` -> React app (SPA fallback to `index.html`)
  - `/api/order/*` -> order-service
  - `/api/kitchen/*` -> kitchen-service
- Keep health endpoint from Nginx (`/healthz`).

3. Backend preservation and cleanup
- Keep Python order-service and kitchen-service in Flask.
- Keep existing API behavior and response contract for compatibility.
- Standardize env vars and timeouts for service-to-service calls.

4. Container and local orchestration updates
- Add multi-stage frontend Dockerfile: Node build stage + Nginx runtime stage.
- Update `docker-compose.yml` to wire frontend->Nginx->Python APIs.
- Keep Postgres and current schema to avoid data migration risk.

5. AWS migration guardrails (apply now)
- No hardcoded hostnames/ports; env-driven config only.
- Add explicit health/readiness endpoints for all services.
- Externalize secrets (local `.env`, cloud secret manager later).
- Prepare image naming/tagging conventions for ECR.
- Keep stateless app containers and persistent DB storage boundary.

## Execution Order
1. Scaffold `cafe-v4.0` from `cafe-v3.0` structure.
2. Implement React app and Nginx routing.
3. Rewire compose and validate end-to-end order flow.
4. Add/update Kubernetes manifests for Nginx + APIs.
5. Document runbook and AWS migration notes.

## Out of Scope (for first cut)
- Full AWS deployment (EKS/ECS/ALB/Terraform wiring).
- Authn/authz changes.
- Database schema redesign.
