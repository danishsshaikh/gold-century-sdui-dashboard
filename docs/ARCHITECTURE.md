# Architecture

This project is built around one rule: the home dashboard should come from JSON over HTTP. The app can still own native rendering quality, touch handling, image safety, accessibility, and navigation. The backend gets to change the dashboard shape without shipping another mobile build.

## Current Flow

```text
mock backend JSON
  -> fetchHomeDashboard()
  -> schemaValidation.ts
  -> GoldDashboardScreen
  -> ScreenRenderer
  -> componentRegistry
  -> native RN component
```

The important files are:

- `mock-backend/server.js`
- `mock-backend/responses/home-dashboard.json`
- `src/services/homeDashboardApi.ts`
- `src/services/goldRateSocket.ts`
- `src/screens/GoldDashboardScreen.tsx`
- `src/sdui/ScreenRenderer.tsx`
- `src/sdui/registry.ts`
- `src/sdui/components.tsx`
- `src/sdui/types.ts`
- `src/sdui/schemaValidation.ts`

The mock backend serves `GET /api/v1/screens/home-dashboard`. That response contains `screen_id`, `version`, `feature_flags`, and an ordered `components` array.

## Renderer Contract

Each component node follows this shape:

```json
{
  "id": "recommendations",
  "type": "recommended_products",
  "feature_flag": "show_recommendation_section",
  "data": {}
}
```

`ScreenRenderer` does three things:

1. Skips disabled components.
2. Finds the renderer by `type`.
3. Renders the component with `{ data, context }`.

The renderer does not fetch data. It does not know product rules. It is just the bridge between the schema and the native components.

## Component Registry

The registry is an allowlist:

```ts
export const componentRegistry = {
  banner_carousel: BannerCarousel,
  bottom_nav: BottomNav,
  dynamic_form: DynamicForm,
  faq_section: FAQSection,
  gold_rate_banner: GoldRateBanner,
  header: HeaderSection,
  investment_cards: InvestmentCards,
  price_trend_chart: PriceTrendChart,
  recommended_products: RecommendedProducts,
  sticky_cta: StickyCTA,
};
```

This is the safer SDUI model. The backend can choose known components and pass data into them. It cannot send arbitrary JS, arbitrary native module names, or local file paths.

## Unknown Components

The fixture includes this test node:

```json
{
  "id": "future-test",
  "type": "premium_exclusive_section",
  "feature_flag": "show_unknown_test",
  "data": {}
}
```

If that flag is turned on, the app logs:

```text
[SDUI] Unknown component type: premium_exclusive_section
```

Then it renders `UnknownComponentFallback`. In a production build I would probably render `null` for most unknown sections and send telemetry. For this assignment, a visible fallback makes the behavior easy to verify.

## Feature Flags

Flags live at `screen.feature_flags`.

The renderer supports section-level flags through `component.feature_flag`. The investment cards also support item-level gating for the wallet card through `show_wallet_section`.

This matters because product teams usually do not only test whole sections. They test one card, one banner, one CTA label, or one route. The current shape supports that without making a second screen response.

## API Versioning

The response currently has:

```json
{
  "screen_id": "home_dashboard_v2",
  "version": "2.1.0"
}
```

That is enough for the assignment. It is not enough for a real rollout.

For production I would add:

- `schema_version`
- `min_app_version`
- `expires_at`
- `experiment_id`
- `locale`
- `checksum` or response signature

The app should reject unsupported major schema versions and use the last compatible response. The backend should keep old schema versions alive until the active app population moves forward.

## API Boundary And Fallback

`fetchHomeDashboard()` is the API boundary. It fetches the HTTP response, validates the minimum shape, and stores the last good response in memory.

Current fallback:

1. Fetch remote schema.
2. If fetch fails, use `lastSuccessfulResponse`.
3. If there is no successful response yet, throw and show retry UI.

Production fallback should be stricter:

1. Fresh remote schema.
2. Persisted compatible schema with TTL.
3. Bundled safe schema.
4. Retry state.

I would store the persisted response in AsyncStorage or SQLite with `screen_id`, `version`, `expires_at`, and app build metadata. A cached money screen should not live forever.

## Live Gold Price

`src/services/goldRateSocket.ts` simulates a WebSocket feed with `setInterval`. It sends `gold_rate_updated` payloads every five seconds.

`GoldDashboardScreen` subscribes only when `enable_live_gold_rate` is not false. The update is kept outside the screen schema so a price tick does not rebuild the whole layout.

A real implementation would need:

- WebSocket client
- reconnect with backoff
- heartbeat
- stale price state
- server timestamp handling
- telemetry for connect, disconnect, reconnect, and stale display

The payload shape is already close to what that real socket would send.

## Navigation And Intents

The home schema can send redirect URLs. The current app handles `/buy-gold` and opens `BuyGoldScreen`.

That Buy Gold screen is local React Native UI. It is not rendered by SDUI. I would keep high-risk flows this way until the schema has stronger validation and typed action contracts.

The better production model is typed intents:

```json
{
  "action": "open_route",
  "route": "buy_gold"
}
```

The app then validates the route and parameters before doing anything. Raw URLs should be allowlisted.

## Assets

The schema uses values such as:

```json
{ "image": "asset://goldbar" }
{ "icon": "upi" }
```

The client resolves those in native code. That gives the backend control over which asset to show, but not the ability to load any local file. Remote `http` and `https` URLs are supported for banner-style images.

For production I would include image dimensions in the schema. That avoids layout jumps before remote images finish loading.

## Analytics

The renderer context exposes `emitAnalytics`. Components call it on user actions:

- Buy Gold CTA press
- Banner press with redirect URL
- Investment card press
- Recommended product press
- Calculator CTA press
- Sticky CTA press

I would add these events before release:

- screen schema impression with `screen_id` and `version`
- component impression when a section becomes visible
- unknown component seen
- feature flag exposure
- socket connect and stale price events
- form error and success events

Analytics should include schema metadata. Otherwise it becomes hard to explain why two users saw different home screens.

## Native Module Strategy

React Native is fine for the SDUI shell. Native modules should be used where the platform needs to be trusted or fast.

Good native candidates:

- secure token storage
- KYC SDKs
- payment SDKs
- device attestation
- biometric auth
- push notifications for price alerts
- native charting if JS chart performance becomes a real problem

The schema should not call native modules by name. It should emit a typed intent, and the app should decide if that intent is allowed.

## Performance Notes

The current app keeps the rendering path simple:

- Registry lookup is O(1).
- Horizontal sections use `FlatList`.
- Live price updates only touch `liveGoldRate`.
- Unknown components are isolated.
- The chart data comes from the schema and the pointer value is calculated from the active range and touched point.

The main performance work left is not clever rendering. It is boring guardrails:

- memoize larger renderers by `id` and stable `data`
- avoid new inline objects where sections re-render often
- add image dimensions to schema
- add CDN image sizing
- add marks for schema fetch, first render, and expensive section render time

## Security Notes

This app should be treated like a money product even in a demo.

Production requirements I would add:

- HTTPS only
- certificate pinning if threat model requires it
- schema response signing for high-risk surfaces
- strict component allowlist
- redirect allowlist
- no arbitrary code execution from schema
- client and server validation for dynamic form fields
- minimum app version checks
- kill switches for bad experiments

The current repo demonstrates the allowlist and graceful fallback pieces. It does not claim to solve the full security story.

## What I Would Improve Next

The first real improvement is a shared schema contract. Right now TypeScript types and runtime checks live in the app. A production team needs JSON Schema or a generated contract used by both backend and mobile CI.

The second improvement is persisted fallback. An in-memory fallback helps during one session, but it does not help after a cold start.

The third improvement is action typing. URLs are fine for a demo. Money flows should use explicit intents with validated parameters.

The fourth improvement is a real socket server. The current timed publisher proves the state boundary, but it does not test reconnects or stale data.
