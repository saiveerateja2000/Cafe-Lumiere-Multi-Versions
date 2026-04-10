# Cafe Lumiere v4.0 - Changelog

## What's New in v4.0

### Frontend Platform Upgrade
- Replaced Python Flask-rendered frontend with React application.
- Frontend is built with Vite and served as static assets.

### Nginx Frontend Gateway
- Added Nginx as frontend web server.
- Added reverse proxy rules for:
  - `/api/orders*` -> order-service
  - `/api/kitchen/orders*` -> kitchen-service
  - `/api/display/orders` -> kitchen-service
- Added frontend health endpoint at `/healthz`.

### On-Prem Kubernetes Readiness
- Frontend liveness/readiness probes updated to `/healthz`.
- Kept existing service names and ports for compatibility.

### Compatibility
- Preserved order lifecycle and existing backend API contracts.
- Preserved database schema and service boundaries.

---

Version: 4.0
Release Date: 2026-04-10
Theme: React + Nginx On-Prem Baseline
