# Airwash

Multi-platform marketplace MVP for car detailing services in Ukraine.

## Workspace

- `apps/web` - client web app.
- `apps/mobile` - Expo mobile app for clients and detailers.
- `apps/api` - NestJS backend API.
- `apps/admin` - admin panel.
- `packages/config` - shared configuration.
- `packages/types` - shared domain types and API contracts.
- `packages/ui` - shared UI primitives and design tokens.
- `packages/utils` - shared utility functions.

## MVP focus

1. Authentication for clients, detailers, and admins.
2. Detailer profiles with services and portfolio.
3. Booking flow for time, location, service, and detailer.
4. Order lifecycle from created to completed.
5. Payments, ratings, and reviews.
6. Basic admin operations and dispute visibility.

## Local start

```bash
pnpm install
pnpm dev
```

Create `.env` from `.env.example` before running the API.

