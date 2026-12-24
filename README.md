# OpenShift Microservices Demo

![OpenShift](https://img.shields.io/badge/OpenShift-manifests-EE0000?logo=redhatopenshift&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?logo=nodedotjs&logoColor=white)
![NGINX](https://img.shields.io/badge/NGINX-frontend-009639?logo=nginx&logoColor=white)
![Status](https://img.shields.io/badge/status-work%20in%20progress-orange)

A learning project: a small frontend and backend with Dockerfiles and Kubernetes/OpenShift manifests.

> **Status: work in progress, not production-ready.** After I finish my ObservableShop project, this is the next project I will work on. The roadmap below shows where I will start.

## Current status

| Area | State |
|------|-------|
| Backend (Node.js/Express) | **Written.** 3 endpoints with a JWT demo, secret read from the environment |
| Frontend (NGINX) | **Written.** One page with a button; it cannot reach the backend yet |
| Kubernetes/OpenShift manifests | **Written.** Deployments, Services, PVC, Route |
| MongoDB | Defined in the manifests, not used by the backend yet |
| Istio | Traffic split files only; there is no v2 to split to yet |
| Helm | Skeleton only, no templates |
| CI (GitHub Actions) | Builds the backend image only |
| Monitoring, tests | Planned |

## Architecture

Solid lines are defined in the repository today. Dashed lines are planned.

```mermaid
graph LR
    User["User"] -->|HTTP| Route["OpenShift Route"]
    Route --> Front["Frontend<br/>NGINX, 2 replicas"]
    BackSvc["backend-service :3000"] --> Back["Backend v1<br/>Node.js, 2 replicas"]
    Secret["Secret: backend-secret"] --> Back
    Mongo[("MongoDB")] --> PVC["PVC 1Gi"]

    Front -.->|"/api"| BackSvc
    Back -.-> Mongo
    BackSvc -.->|"Istio split"| V2["Backend v2"]

    classDef planned stroke-dasharray: 5 5,fill:#f5f5f5,color:#555,stroke:#999
    class V2 planned
```

## API

| Method and path | Action |
|-----------------|--------|
| `GET /api` | returns a test message |
| `POST /login` | issues a JWT valid for one hour, without checking any credentials (demo only) |
| `GET /secure` | returns data only if the `Authorization` header holds a valid token |

## Deploying

Replace `your-dockerhub` in `k8s/backend.yaml` and `k8s/frontend.yaml` with your own image registry, build and push both images, then:

```bash
oc new-project microservices-demo
oc create secret generic backend-secret --from-literal=JWT_SECRET=<your-value>
oc apply -f k8s/
```

With the current files the full application does not work end to end yet. See the roadmap.

## Repository layout

    backend/              Express API and its Dockerfile
    frontend/             HTML page and its Dockerfile
    k8s/                  Deployments, Services, PVC, Route
    istio/                VirtualService and DestinationRule
    helm/                 Chart skeleton
    .github/workflows/    CI workflow

## Roadmap

### Step 1: Make it work (start here)
- [ ] NGINX: forward `/api` to `backend-service`
- [ ] Frontend image that runs without root on port 8080, and update the Service
- [ ] Add `package.json` for the backend
- [ ] Deploy to a cluster and check every endpoint

### Step 2: Automate
- [ ] Tests for the three endpoints
- [ ] GitHub Actions: build both images, push them, then deploy

### Step 3: Data and security
- [ ] Connect the backend to MongoDB
- [ ] Check real credentials in `/login`

### Step 4: Extend
- [ ] Backend v2 and the Istio traffic split
- [ ] Helm templates
- [ ] Prometheus metrics and Grafana dashboards
