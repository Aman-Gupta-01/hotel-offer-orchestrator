# Hotel Offer Orchestrator

Node.js and TypeScript service. It queries two mock hotel suppliers in parallel through a Temporal workflow, chooses the cheapest offer for each hotel name, stores the deduplicated results in Redis, and applies optional price filters in Redis.

## Run with Docker Compose

Requirements: Docker Desktop with Compose.

```bash
docker compose up --build
```

The API is available at `http://localhost:3000`. Compose starts PostgreSQL for Temporal, Temporal, Redis, the Express API, and a separate Temporal worker. Stop the stack with `docker compose down`.

## API

```http
GET /api/hotels?city=delhi
GET /api/hotels?city=delhi&minPrice=5000&maxPrice=6000
GET /supplierA/hotels?city=delhi
GET /supplierB/hotels?city=delhi
GET /health
```

`city` is required for the aggregated endpoint. `minPrice` and `maxPrice` are optional inclusive bounds. The response from `/api/hotels` is a JSON array of `{ name, price, supplier, commissionPct }`. Each request runs the comparison workflow, replaces the city's Redis sorted set with the resulting offers, and queries that set by price score.

Supplier data is static and includes overlapping Delhi hotels. To simulate an unavailable supplier, set `SUPPLIER_A_ENABLED=false` or `SUPPLIER_B_ENABLED=false` in the environment before starting Compose. The supplier endpoint returns HTTP 503, the health endpoint reports the supplier as unhealthy, and aggregate requests fail with HTTP 503 after Temporal retries.

## Local development

Requires Node.js 22+, npm, Redis, and a running Temporal server on `localhost:7233`.

```bash
npm install
npm run build
npm start
```

In a second terminal, run `npm run start:worker`. Configure `REDIS_URL`, `TEMPORAL_ADDRESS`, `TEMPORAL_NAMESPACE`, and `TEMPORAL_TASK_QUEUE` as needed. `npm run build` compiles the TypeScript files in `src/` to JavaScript in `dist/`.

## Postman

Import [`postman/Hotel Offer Orchestrator.postman_collection.json`](postman/Hotel%20Offer%20Orchestrator.postman_collection.json). It covers Delhi overlaps, Redis price filtering, an empty city, both mock suppliers, and health. Supplier outages can be simulated through the Compose environment variables above.
