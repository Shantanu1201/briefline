# Briefline

**Briefline** is a calm, editorial business news briefing web app built for MBA students preparing for interviews, case discussions, and commercial conversations.

## Features

- **Page 1 — Choose a topic**: Eight focused desks (*Finance & Markets*, *Business & Strategy*, *Economy & Policy*, *Technology*, *Marketing & Brands*, *Startups & Entrepreneurship*, *Sports*, and *Leadership & People*).
- **Page 2 — Topic news feed**:
  - Ordered by an MBA & interview relevance score (business/market impact, Indian economy & policy significance, strategic moves like M&A/leadership, interview relevance, and recency).
  - Persistent sidebar topic switcher (with a compact drawer on smaller screens).
  - Filter by **All**, **Breaking**, and **Trending**; sort by **Importance** or **Newest**; search headlines and publishers.
  - Cross-publisher clustering/deduplication: **Trending** is applied only when multiple publishers cover the same story; **Breaking** is applied only when explicitly signaled by a trusted source.
- **Page 3 — Story brief**:
  - Concise ~40% context brief in original wording, highlighting what happened, why it matters, and what to watch next.
  - Honest handling when a feed provides too little detail (never fabricates facts or scrapes restricted pages).
  - Prominent **More details** button that opens the original publisher article in a new tab, while preserving your feed context when you navigate back.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Backend**: Express + `fast-xml-parser` for official RSS feed aggregation and optional NewsAPI integration
- **Tests**: Vitest

## Local Setup & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure news sources (optional)**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - By default, Briefline fetches official public RSS feeds from **The Economic Times**, **Mint**, **The Times of India**, **Hindustan Times**, **CNBC**, **The Washington Post**, **The New Yorker**, and **Al Jazeera** (`BRIEFLINE_ENABLE_RSS=true`).
   - **Press Trust of India (PTI)** and **ANI** do not expose open unauthenticated RSS feeds; to include wire coverage and **@ANI on X (Twitter)**, configure `NEWSAPI_KEY=` and/or `X_BEARER_TOKEN=` in `.env`.
   - If you are offline, behind a restricted network, or set `BRIEFLINE_DEMO_ONLY=true`, Briefline starts cleanly and displays a clear **Demo data** badge with realistic sample stories.

3. **Run in development mode** (starts both the API server on `:3001` and Vite dev server on `:5173`):
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build and run for production**:
   ```bash
   npm run build
   npm start
   ```

5. **Run typecheck & unit tests**:
   ```bash
   npm run lint
   npm test
   ```

## Mobile App (iPhone / iOS 13+ & Android 15+)

### Option 1: Install Immediately as a PWA (No Xcode or Android Studio required)
Briefline includes a web app manifest, iOS home-screen meta tags, safe-area inset support, and a service worker:
1. Start the server (`npm start`) — it listens on both `http://localhost:3001` and your Wi-Fi LAN IP (printed in the terminal).
2. On **iPhone (iOS 13+)**, open the LAN URL in Safari, tap **Share** -> **Add to Home Screen**.
3. On **Android (15+)**, open the LAN URL in Chrome and tap **Install app**.

### Option 2: Native Capacitor Projects (`android/` & `ios/`)
Native wrapper projects are pre-configured in `android/` (Android 15+, `minSdkVersion = 35`) and `ios/` (`IPHONEOS_DEPLOYMENT_TARGET = 13.0`):
- Sync web assets to native projects:
  ```bash
  npm run mobile:sync
  ```
- **Android APK/AAB**: Open `android/` in Android Studio (requires Android SDK 35+) and build/run on device.
- **iPhone / iOS App**: Open `ios/App/App.xcworkspace` in Xcode on a Mac, set your Apple Developer signing team, and run on your iPhone 17.
- To point a standalone native build to a hosted or LAN backend, set `VITE_API_BASE_URL=http://<your-server-ip>:3001` before running `npm run mobile:sync`.

## Project Structure

- `shared/` — Topic definitions, types, deduplication, MBA relevance ranking, and brief builder.
- `server/providers/` — Modular news providers (`rssProvider.ts`, `newsApiProvider.ts`, `demoProvider.ts`). Add new publishers to `RSS_FEED_REGISTRY` or implement `NewsProvider`.
- `server/services/newsService.ts` — Caching, provider orchestration, and graceful fallback to demo data.
- `src/pages/` — Page 1 (`HomePage.tsx`), Page 2 (`TopicFeedPage.tsx`), and Page 3 (`StoryBriefPage.tsx`).
