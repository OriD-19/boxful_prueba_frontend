# Boxful Frontend AGENTS Guide

This document is for an implementation agent that will build the frontend application consuming the Boxful API.

## Mission
Build a production-quality frontend for business owners using Next.js + React on top of the existing Boxful backend API.

The frontend must cover:
- Registration
- Login
- Dashboard view (summary + recent activity)
- Product catalog CRUD basics for order creation flow
- Order creation
- Order history
- Real-time order updates via SSE

## Technology Requirements
- Next.js (App Router)
- React
- TypeScript
- Styling: Tailwind CSS or CSS Modules
- Data fetching: native `fetch` + typed API client (or React Query if preferred)
- Form validation: Zod + react-hook-form (recommended)

## Backend API Contract
Backend prefix is `/api`.

Base URL example:
- `http://localhost:3000/api`

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout` (requires bearer token)

### User
- `GET /users/me`
- `PATCH /users/me`

### Products
- `POST /products`
- `GET /products`
- `GET /products/:id`
- `PATCH /products/:id`
- `DELETE /products/:id`

### Orders
- `POST /orders`
- `GET /orders?page=1&pageSize=20`
- `GET /orders/:id`
- `PATCH /orders/:id/status`
- `GET /orders/events/stream` (SSE, requires auth)

### Pricing
- `GET /pricing/rates`
- `PATCH /pricing/rates/:dayOfWeek`

## Business Rules to Respect in UI
- Order status flow:
  - `PENDING -> COLLECTED -> DELIVERED -> SETTLED`
- COD order creation requires `codAmount`.
- Marking COD order as `DELIVERED` requires `actualAmountCollected`.
- `amountToSettle` semantics:
  - COD: `actualAmountCollected - shippingCost - codFee`
  - non-COD: `-shippingCost`
- User has `totalAmountToSettle` maintained by backend; display it in dashboard/profile summary.

## Frontend App Structure (Recommended)
```
src/
  app/
    (auth)/
      login/page.tsx
      register/page.tsx
    (dashboard)/
      dashboard/page.tsx
      orders/page.tsx
      orders/new/page.tsx
      orders/[id]/page.tsx
      products/page.tsx
    layout.tsx
  components/
    auth/
    dashboard/
    orders/
    products/
    ui/
  lib/
    api/
      client.ts
      auth.ts
      users.ts
      products.ts
      orders.ts
    sse/
      orders-stream.ts
    validation/
      auth.ts
      product.ts
      order.ts
  types/
    api.ts
```

## Authentication and Session Handling
Use secure token handling suitable for web apps.

Preferred strategy:
1. Save tokens in HTTP-only cookies via Next.js route handlers/server actions.
2. Keep access token short-lived.
3. Refresh token using `/auth/refresh` when access token expires.
4. On logout, call `/auth/logout` and clear session cookies.

Minimum requirements:
- Never store refresh token in localStorage.
- Handle 401 globally by triggering refresh or redirect to login.

## SSE Real-time Updates
Backend SSE endpoint:
- `GET /api/orders/events/stream`

Event types emitted:
- `order.created`
- `order.status.updated`

Event payload shape:
- `type`
- `userId`
- `orderId`
- `status`
- `amountToSettle`
- `occurredAt`

Important implementation detail:
- Browser `EventSource` does not support custom Authorization headers.
- Use one of these approaches:
  1. `@microsoft/fetch-event-source` (recommended) with bearer headers, or
  2. Proxy SSE through a Next.js server endpoint that injects auth.

Realtime UX behavior:
- When order event arrives, update in-memory order list/details instantly.
- Show non-blocking toast for status changes.
- Keep optimistic UI conservative; backend is source of truth.

## Pages and Feature Requirements
### Register
- Form fields: firstName, lastName, email, password, optional sex, birthDate, whatsappNumber.
- Client-side validation + backend error rendering.

### Login
- Email + password.
- On success: create session, redirect to dashboard.

### Dashboard
- Show:
  - user basic data (`/users/me`)
  - `totalAmountToSettle`
  - recent orders snapshot
  - order counts by status (compute client-side from fetched list if needed)

### Products
- List products.
- Create product (name, dimensions, weight).
- Edit/delete product.

### Create Order
- Create order form with:
  - pickup data
  - recipient data
  - COD toggle and amount
  - list of selected products + quantity
- Load products from `/products` for product selector.

### Order History
- Paginated order list using `page` and `pageSize` query.
- Detail view for one order.
- Status badge and settlement values displayed clearly.
- Subscribe to SSE and live-update status in list/detail pages.

## API Client Guidelines
- Create typed request/response models in `types/api.ts`.
- Centralize fetch wrapper with:
  - base URL
  - auth header injection
  - error normalization
  - retry policy for transient failures
- Keep endpoint code isolated from UI components.

## Validation and Error UX
- Render field-level errors for 400 validation responses.
- Render global error banners for network/server failures.
- Preserve user input on failed submit.
- Disable submit button while request is in-flight.

## Accessibility and UX Requirements
- Keyboard-navigable forms.
- Labels and aria attributes on controls.
- Loading skeletons for list pages.
- Empty states for no products/no orders.
- Mobile-friendly responsive layout.

## Security Requirements
- Do not log tokens.
- Do not expose secrets in client bundles.
- Sanitize any untrusted rich text rendering.
- Use HTTPS assumptions for production deployment.

## Delivery Checklist
1. Auth flow works: register -> login -> session persistence -> logout.
2. Dashboard shows `totalAmountToSettle` and latest order info.
3. Product CRUD works end-to-end.
4. Order creation works for COD and non-COD.
5. Order history and detail views render correctly.
6. SSE stream updates UI in near-real-time.
7. Error handling and loading states implemented.
8. Strict TypeScript and lint pass.

## Suggested Milestones
1. Project scaffold + auth/session foundation.
2. Product management screens.
3. Order creation flow.
4. Order history and details.
5. SSE integration and live updates.
6. Polish, accessibility, QA.

## Notes for the Agent
- Treat backend responses as authoritative; do not replicate backend business rules beyond UI validation.
- Keep components small and composable.
- Prefer explicit types over `any`.
- Build with maintainability first; avoid tightly coupling page components to fetch logic.
