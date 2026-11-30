# Dicol Lead

Angular standalone application scaffold with authentication and initial task management.

## Runtime dependencies
- Angular 20.3 packages
- RxJS 7.8
- Zone.js 0.15
- tslib 2.8

## Development dependencies
- Angular CLI and build tooling 20.3
- TypeScript 5.9
- Jasmine and Karma test tooling
- ESLint 9

## Module references
- `app.routes.ts` lazy-loads Authentication and Tasks.
- Authentication depends on Core API, Auth, Guards, Interceptor, Router, Reactive Forms, and RxJS.
- Tasks depend on Core API, Auth Guard, Router, Reactive Forms, DatePipe, RxJS, and Signals.
- Core has no feature-module dependency. Features may reference Core and Shared, but features must not reference each other directly.

## API endpoints
- POST `/api/auth/otp/request`, `/verify`, `/pin`, `/login`, `/refresh`, `/logout`
- GET/POST `/api/tasks`
- GET/PUT/DELETE `/api/tasks/:id`

## Run
```bash
npm install
npm start
```

API base URL: `https://localhost:7001/api` in `src/environments/environment.ts`.

## Security
Keep access tokens in memory. Prefer a short-lived access token and an HttpOnly, Secure, SameSite refresh cookie. Replace the temporary generated device ID with a backend-issued registered-device ID.
