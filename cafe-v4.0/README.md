# Cafe Lumiere v4.0

Microservices cafe management application with a React frontend served by Nginx, Python Flask backend services, and PostgreSQL.

This v4.0 release is focused on on-prem Kubernetes deployment and keeps the same business functionality from previous versions.

## Functional Scope (Unchanged)

- Customer ordering page
- Kitchen operations dashboard
- Public display board for ready/preparing orders
- Same order lifecycle: `ordered -> preparing -> ready -> served`
- Same backend services and database behavior

## Stack

- Frontend: React (Vite build)
- Web server and reverse proxy: Nginx
- Backend: Python 3.11 + Flask (order-service, kitchen-service)
- Database: PostgreSQL 15
- Orchestration: Docker Compose, Kubernetes, Helm

## Access Points

- Customer Orders: http://localhost:5000
- Kitchen Dashboard: http://localhost:5000/kitchen
- Display Board: http://localhost:5000/display
- Frontend health: http://localhost:5000/healthz
- Order API health: http://localhost:5001/health
- Kitchen API health: http://localhost:5002/health

## Quick Start (Docker Compose)

```bash
cd cafe-v4.0
docker-compose up --build
```

## On-Prem Kubernetes Deployment

```bash
cd cafe-v4.0

# Deploy PostgreSQL via Helm chart
helm install cafe-db ./helm/postgresql

# Deploy namespace + services + deployments
kubectl apply -f k8s/deployments.yaml

# Verify rollout
kubectl get pods -n cafe-lumiere
kubectl get svc -n cafe-lumiere
```

## Frontend Routing Rules (Nginx)

- `/`, `/kitchen`, `/display`: served as React SPA routes
- `/api/orders*`: proxied to order-service
- `/api/kitchen/orders*`: proxied to kitchen-service
- `/api/display/orders`: proxied to kitchen-service

## Notes

- Frontend is now static React assets served by Nginx on port `5000`.
- Python backend service contracts are intentionally preserved for compatibility.
- This version is on-prem first; AWS-specific adaptation will be a later phase.
