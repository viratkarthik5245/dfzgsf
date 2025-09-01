# Bank of APIs — Eureka + Gateway Starter

A production-style skeleton using **Netflix Eureka** for service discovery and **Spring Cloud Gateway**
as the single entry point. Angular UI calls the gateway; gateway load-balances to services by service-id.

## Services
- **discovery-server** — Eureka server (http://localhost:8761)
- **api-gateway** — Spring Cloud Gateway (http://localhost:8080)
- **auth-service** — JWT issue/validate via Eureka
- **account-service** — Accounts/Statements via Eureka
- **common** — shared DTOs/models

## Run order
Open four terminals:

```bash
# 1) Eureka
cd backend/discovery-server
./mvnw spring-boot:run

# 2) Gateway
cd backend/api-gateway
./mvnw spring-boot:run

# 3) Auth
cd backend/auth-service
./mvnw spring-boot:run

# 4) Account
cd backend/account-service
./mvnw spring-boot:run
```

UI (Angular):

```bash
cd frontend
npm install
npm run start
# http://localhost:4200
```

The UI sends requests to `http://localhost:8080/...` (Gateway), which forwards to `lb://AUTH-SERVICE` or `lb://ACCOUNT-SERVICE` behind the scenes.

> JWT secret is **dev-only**. Replace `JWT_SECRET` env var in production.
