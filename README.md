# Exp 6 – 3 Microservices with Jenkins CI/CD and Docker

This repo contains **three Node.js Express microservices** (`user-service`, `order-service`, `payment-service`), each containerized with Docker. A single **Jenkinsfile** builds, tests, and pushes images to Docker Hub user **atharvauparekj**, and **docker-compose.yml** runs them locally.

## Services & Ports
- user-service → http://localhost:3001/users
- order-service → http://localhost:3002/orders
- payment-service → http://localhost:3003/payments

## Quick Start (Local)
```bash
# 1) Run all services
docker compose up --build -d

# 2) Hit endpoints
curl http://localhost:3001/users
curl http://localhost:3002/orders
curl http://localhost:3003/payments
```

## Build & Push Manually (without Jenkins)
```bash
# From repo root
docker build -t atharvauparekj/user-service:1.0.0 ./user-service
docker push  atharvauparekj/user-service:1.0.0
docker build -t atharvauparekj/order-service:1.0.0 ./order-service
docker push  atharvauparekj/order-service:1.0.0
docker build -t atharvauparekj/payment-service:1.0.0 ./payment-service
docker push  atharvauparekj/payment-service:1.0.0
```

## Jenkins Setup
1. Create a **Multibranch** or **Pipeline** job that loads `Jenkinsfile` from your repo.
2. Add Docker Hub credentials in *Manage Jenkins → Credentials* with ID `dockerhub-creds` (username/password of **atharvauparekj**).
3. Ensure the Jenkins agent has Docker CLIs and permission to run Docker.
4. Run the pipeline; it will build, test, tag and push images:
   - `atharvauparekj/user-service:<git-sha>`
   - `atharvauparekj/order-service:<git-sha>`
   - `atharvauparekj/payment-service:<git-sha>`

## Clean Up
```bash
docker compose down -v
```

