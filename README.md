# Gold Century SDUI Home

This is a React Native take-home assignment for a gold investment app. The home dashboard is rendered from an HTTP JSON response, not from a local TS object. The client owns the renderers and the backend response owns the section order, copy, cards, image tokens, feature flags, chart seed data, and CTAs.

The visual direction follows the supplied Gold Century references: dark charcoal surfaces, restrained gold accents, a price chart with range chips, a full-width Buy Gold CTA, investment cards, product cards, a calculator, FAQ rows, and a bottom nav.

## Run It

Install packages:

```sh
yarn install
```

Start the mock backend:

```sh
yarn mock:api
```

It serves:

```text
GET http://localhost:3001/health
GET http://localhost:3001/api/v1/screens/home-dashboard
```

Start Metro in another terminal:

```sh
yarn start
```

Run the app:

```sh
yarn android
# or
yarn ios
```

Android emulator builds call `http://10.0.2.2:3001`. iOS simulator builds call `http://localhost:3001`. For a physical device, expose the mock backend on the local network and update `src/services/homeDashboardApi.ts` with that machine IP.

## Checks

```sh
yarn lint
npx tsc --noEmit
yarn test
```

If Jest gets stuck on a local Watchman issue, this is the command I use:

```sh
yarn test --runInBand --watchman=false
```

## What Is SDUI-Backed

The home screen response lives in `mock-backend/responses/home-dashboard.json`.

It currently drives:

- Header
- Promotional banner carousel
- Price trend chart
- Buy Gold sticky CTA
- Investment cards, including SIP, one-time buy, and wallet
- Bottom nav
- Gold rate banner
- Recommended products
- Dynamic calculator form
- FAQ section
- Unknown component test case

The renderer lives in `src/sdui/ScreenRenderer.tsx`. It reads each component node, checks the feature flag, looks up the native renderer in `src/sdui/registry.ts`, and renders it. Unknown component types are logged and shown as a safe fallback instead of crashing the app.

The Buy Gold CTA opens `src/screens/BuyGoldScreen.tsx`. That screen is a connected demo flow, but it is not SDUI-rendered yet. I kept it that way because the assignment mainly asks for the home dashboard to be server-driven, and payment-style flows need tighter control than a first-pass schema should have.

## Backend Shape

The mock backend is intentionally boring:

- `mock-backend/server.js` is a tiny Node HTTP server.
- `mock-backend/responses/home-dashboard.json` is the versioned screen fixture.
- `mock-backend/README.md` documents the local routes.

The app fetches the response in `src/services/homeDashboardApi.ts`, validates the top-level contract in `src/sdui/schemaValidation.ts`, then stores the last successful response in memory. That gives the current session a basic fallback if the next request fails.

## Images And Icons

The backend sends stable strings such as `asset://goldbar`, `upi`, `gold`, `wallet`, `bell`, and `home`. The client maps those strings to bundled assets or vector-like native drawing code.

This is deliberate. A real backend should not decide arbitrary local require paths. It should send semantic asset IDs or safe remote URLs, and the app should decide what it is allowed to load.

Bundled image assets used in this version:

- `src/assets/images/goldbar.png`
- `src/assets/images/UPI.png`

Remote `http` and `https` image URLs are also supported by the image resolver.

## Live Gold Rate

The assignment asks for WebSocket-style live price updates. In this repo the stream is simulated in `src/services/goldRateSocket.ts` with a timed publisher. It sends the same payload shape a socket would send:

```json
{
  "event": "gold_rate_updated",
  "data": {
    "new_price": "Rs.9,320 / gram",
    "change": "+Rs.150",
    "updated_at": "10:45 AM"
  }
}
```

The live update only changes the gold rate state. It does not refetch the whole dashboard.

## Feature Flags

Flags live under `screen.feature_flags` in the response. Components can also carry a `feature_flag` key.

Examples in the fixture:

- `show_wallet_section`
- `show_recommendation_section`
- `enable_live_gold_rate`
- `show_price_trend_chart`
- `show_bottom_nav`
- `show_calculator_section`
- `show_faq_section`
- `show_unknown_test`

The wallet card is also guarded at item level, so the renderer can hide one card without hiding the whole investment section.

## Known Limits

This is a take-home build, not a full production SDUI platform.

- The schema guard is lightweight. It catches broken top-level responses, but it is not a full JSON Schema validator.
- Offline fallback is in memory only. Relaunching the app clears it.
- The live price feed is simulated, not backed by a real WebSocket server.
- Redirect handling is intentionally narrow. `/buy-gold` is wired. Other URLs are analytics-only unless the app adds routes for them.
- The Buy Gold screen is connected from SDUI, but the screen itself is local native UI.

## What I Would Do Next

First, I would add a proper schema package shared by backend and app. That would include JSON Schema validation, fixtures for every supported version, and migration tests.

Second, I would replace the simulated stream with a real socket client: reconnect, heartbeat, stale price copy, and telemetry for disconnects.

Third, I would persist the last compatible screen response with a TTL. The fallback order should be fresh response, cached compatible response, bundled safe response, then a retry state.

For a money app, I would also add URL allowlists, schema signing, minimum app version checks, and typed native intents for payment or KYC flows.
