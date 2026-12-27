# rn-learning

Incremental React Native learning project (Expo + TypeScript) tailored for a Senior Android Developer.

## Prerequisites

- **Node.js 24 LTS (`>=24.3.0 <25`)** — pinned in [`mise.toml`](mise.toml) (auto-switched by `mise`) and [`.nvmrc`](.nvmrc) (for `nvm use`)
- **Android Emulator** (Android SDK / `adb`) and/or **iOS Simulator** (Xcode on macOS)

Check your environment after installing dependencies:

```bash
npx expo-doctor
```

## Quick Start

Install dependencies and start the Metro dev server:

```bash
npm ci
npm start
```

Then press:
- `a` — open on the **Android Emulator** (or run `npm run android`)
- `i` — open on the **iOS Simulator** (or run `npm run ios`)

> Uses Expo Go for now — no local Gradle/Xcode native build required until Step 7 (`prebuild`).

## Learning Roadmap

- [x] **Step 1 — Project Setup, Metro & Fast Refresh** (Expo SDK 58, React Native 0.88, TypeScript) — [Walkthrough](docs/step-01-project-setup.md)
- [x] **Step 2 — Core UI, Styling & Flexbox** (vs. Jetpack Compose / Views) — [Walkthrough](docs/step-02-core-ui-flexbox.md)
- [x] **Step 3 — Components, Props, State & Effects** (`useState`, `useEffect`) — [Walkthrough](docs/step-03-components-state-effects.md)
- [ ] **Step 4 — Lists & User Input** (`FlatList`, `TextInput`, keyboard handling)
- [ ] **Step 5 — Navigation** (Stack & Tabs, typed params)
- [ ] **Step 6 — Async Data, Networking & Local Persistence**
- [ ] **Step 7 — Platform-Specific Code, Native Builds (`prebuild`) & New Architecture**
- [ ] **Step 8 — Testing, Linting & Release Basics**
