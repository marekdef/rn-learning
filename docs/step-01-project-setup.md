# Step 01: Project Setup, Metro & Fast Refresh

> Android → React Native walkthrough for the Expo SDK 58 (`blank-typescript`) project setup.

## Project Structure (Android Mental Model)

| File | Role in React Native / Expo | Closest Android Equivalent |
| --- | --- | --- |
| [`package.json`](../package.json) | Dependencies, devDeps, and npm scripts (`start`, `android`, `ios`, `web`) | `app/build.gradle.kts` + version catalog |
| [`app.json`](../app.json) | App name, orientation, icons, splash, and iOS/Android config | `AndroidManifest.xml` + `Info.plist` + `defaultConfig` |
| [`tsconfig.json`](../tsconfig.json) | TypeScript compiler config (`strict: true`, extends `expo/tsconfig.base`) | Kotlin compiler options |
| [`index.ts`](../index.ts) | Calls `registerRootComponent(App)` to mount the JS root into the native shell | `MainActivity.onCreate` → `setContent { ... }` |
| [`App.tsx`](../App.tsx) | Root React function component | Root `@Composable fun App()` |

## Does React Native Generate Android Code?

No — your TypeScript/JSX is **not** compiled into Kotlin or Java.

1. **Logic & UI (JS driving real native views):**
   - **Metro** bundles TypeScript into JavaScript, which runs inside **Hermes** (a lightweight JS engine embedded in the app).
   - React Native's C++ engine (**Yoga** for Flexbox layout + **Fabric** renderer) creates **real native Android views** (`ViewGroup`, `TextView`, `ScrollView`, etc.) — not a `WebView` and not a custom canvas.
   - Attaching Android Studio's **Layout Inspector** shows real native Android views in the hierarchy.
2. **Native Android shell (`android/` Gradle project):**
   - Under **Expo Go**, no `android/` or `ios/` directory exists on disk yet — Expo Go already ships the pre-built native shell.
   - Later (Step 7, `npx expo prebuild`), Expo generates `android/` (`MainActivity.kt`, `MainApplication.kt`, `build.gradle`, `AndroidManifest.xml`) and `ios/` from [`app.json`](../app.json). Both folders are already listed in [`.gitignore`](../.gitignore).

## Expo Go vs. Development Builds

- **Expo Go:** Pre-built native APK/IPA published by Expo containing the React Native runtime plus standard Expo modules (camera, safe area, status bar, sensors). Best for fast learning (Steps 1–6) with zero Gradle/Xcode/CocoaPods wait times.
- **Development Build** (`npx expo run:android` / `npx expo run:ios`, or `npx eas-cli@latest build:configure` followed by `npx eas-cli@latest build --profile development`): Required once you add custom native Kotlin/Swift code or third-party native SDKs not bundled in Expo Go (e.g., native Firebase, MMKV, Bluetooth). It compiles your own APK/IPA while keeping the same Metro + Fast Refresh workflow.

## Metro & Fast Refresh

Start Metro with:

```bash
npm start
```

- **Metro** compiles and serves your JS bundle over HTTP to the emulator/simulator.
- **Fast Refresh** hot-swaps edited components automatically on save (`Cmd + S`) while preserving state (like Compose Live Edit).
- Useful shortcuts:
  - Press **`a`** in Metro → open on **Android Emulator**
  - Press **`i`** in Metro → open on **iOS Simulator**
  - Press **`r`** in Metro → full JS reload (`npx expo start -c` clears Metro's cache)
  - Android Emulator Dev Menu: **`Cmd + M`** on macOS / **`Ctrl + M`** on Windows & Linux (double-tap **`R`** to reload)
  - iOS Simulator Dev Menu: **`Cmd + D`** (**`Cmd + R`** to reload)
