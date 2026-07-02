# Architecture

Airwash uses a TypeScript monorepo with separate deployable apps and shared packages.

## Apps

- `web`: client-facing booking experience.
- `mobile`: Expo app for clients and detailers.
- `api`: NestJS API with modular backend boundaries.
- `admin`: operations dashboard for support and marketplace control.

## Backend modules

- `auth`: identity, sessions, tokens, password flows.
- `users`: client/admin user records and account status.
- `detailers`: provider profiles, services, portfolio, availability.
- `bookings`: booking creation, scheduling, matching inputs.
- `orders`: lifecycle transitions and completion rules.
- `payments`: payment records and provider integration boundary.
- `reviews`: ratings, comments, aggregate detailer score updates.
- `admin`: moderation, disputes, manual interventions.

Larger modules should evolve toward clean architecture boundaries:

- `domain`: entities, value objects, domain rules.
- `application`: use cases and ports.
- `infrastructure`: database, storage, external provider adapters.
- `presentation`: controllers, DTOs, WebSocket gateways.

