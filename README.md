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
    User(["👤 User"])

    subgraph OCP["☸️ OpenShift project"]
        Route{{"🌐 Route"}}
        Front["🖥️ Frontend<br/>NGINX · 2 replicas"]
        BackSvc(["🔀 backend-service :3000"])
        Back["⚙️ Backend v1<br/>Node.js · 2 replicas"]
        Secret["🔑 backend-secret"]
        Mongo[("🍃 MongoDB")]
        PVC[("💾 PVC 1Gi")]
        V2["🧪 Backend v2<br/>planned"]
    end

    User -->|HTTP| Route --> Front
    Front -.->|"/api"| BackSvc
    BackSvc --> Back
    Secret --> Back
    Back -.-> Mongo
    Mongo --> PVC
    BackSvc -.->|"Istio split"| V2

    classDef user fill:#6f42c1,stroke:#4b2a85,color:#fff
    classDef route fill:#ee0000,stroke:#a30000,color:#fff
    classDef front fill:#009639,stroke:#00662a,color:#fff
    classDef back fill:#1f6feb,stroke:#0d419d,color:#fff
    classDef secret fill:#f2a900,stroke:#a87500,color:#000
    classDef data fill:#0f766e,stroke:#0a4f4a,color:#fff
    classDef planned fill:#f5f5f5,stroke:#999,color:#555,stroke-dasharray: 5 5

    class User user
    class Route route
    class Front front
    class BackSvc,Back back
    class Secret secret
    class Mongo,PVC data
    class V2 planned
    style OCP fill:#fff5f5,stroke:#ee0000,stroke-width:2px,color:#a30000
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
