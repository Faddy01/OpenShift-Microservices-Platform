# OpenShift Microservices Demo

A learning project: a small frontend and backend with Dockerfiles and Kubernetes/OpenShift manifests. It is work in progress and not production-ready.

## Next steps

After I finish my ObservableShop project, this is the next project I will work on, starting with the known gaps below.

## What is in the repository

| Folder | Content |
|---|---|
| `backend/` | Node.js (Express) API with a JWT demo, and its Dockerfile |
| `frontend/` | One HTML page served by NGINX, and its Dockerfile |
| `k8s/` | Deployments for backend, frontend and MongoDB, Services, a PVC and an OpenShift Route |
| `istio/` | VirtualService and DestinationRule for an 80/20 split between v1 and v2 |
| `helm/` | Starting point only (`Chart.yaml` and `values.yaml`, no templates) |
| `.github/workflows/` | GitHub Actions workflow that builds the backend image |

## API

| Endpoint | Description |
|---|---|
| `GET /api` | Returns a test message |
| `POST /login` | Issues a JWT valid for one hour. It does not check any credentials (demo only) |
| `GET /secure` | Returns data only if the `Authorization` header holds a valid token |

The JWT secret is read from the `JWT_SECRET` environment variable. In Kubernetes it comes from a Secret named `backend-secret`.

## Deploying

Replace `your-dockerhub` in `k8s/backend.yaml` and `k8s/frontend.yaml` with your own image registry, then:

```bash
oc new-project microservices-demo
oc create secret generic backend-secret --from-literal=JWT_SECRET=<your-value>
oc apply -f k8s/
```

## Known gaps

- The frontend button calls `/api`, but NGINX has no proxy to the backend and the Route points only to the frontend
- MongoDB is defined, but the backend does not use it yet
- There is no v2 backend Deployment, so the Istio split has no second version
- The CI workflow does not push images or deploy
- The frontend image uses `nginx:alpine`, which expects to run as root; OpenShift blocks this by default
- No monitoring and no tests
