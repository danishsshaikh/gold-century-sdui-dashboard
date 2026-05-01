# Mock Backend

Local HTTP backend for the SDUI assignment.

## Run

```sh
yarn mock:api
```

## Routes

- `GET /health`
- `GET /api/v1/screens/home-dashboard`

The screen response is stored at `mock-backend/responses/home-dashboard.json`.

The app fetches this endpoint through `src/services/homeDashboardApi.ts`. Android emulator builds use `10.0.2.2`; iOS simulator builds use `localhost`.
