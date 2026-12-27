# Step 02: Core UI, Styling & Flexbox

> Android / Jetpack Compose → React Native walkthrough for layout, styling, safe areas, scrolling, and touch feedback.

In Step 2, we built a static **DevLog** screen in [`App.tsx`](../App.tsx) using only core UI primitives and added `react-native-safe-area-context` in [`package.json`](../package.json).

## Android / Compose ↔ React Native Cheat Sheet

| React Native | Android / Jetpack Compose | Key Gotcha |
| --- | --- | --- |
| `<SafeAreaProvider>` + `<SafeAreaView edges={...}>` | `WindowInsets` / `Modifier.safeDrawingPadding()` | Use `react-native-safe-area-context`, **not** RN's built-in `SafeAreaView` (iOS-only / deprecated). |
| `<View>` | `Column` (by default) | **Unlike web CSS** (`row`), RN Flexbox defaults to `flexDirection: 'column'`. |
| `flexDirection: 'row'` | `Row` | Switches main axis to horizontal. |
| `justifyContent` | `horizontalArrangement` / `verticalArrangement` | Controls alignment along the **main axis**. |
| `alignItems` | `verticalAlignment` / `horizontalAlignment` | Controls alignment along the **cross axis**. |
| `gap: 12` | `Arrangement.spacedBy(12.dp)` | Spacing between direct children without manual margins. |
| `flex: 1` | `Modifier.weight(1f)` / `Modifier.fillMaxSize()` | Essential on text columns inside a `row` so long text wraps instead of pushing sibling badges off-screen. |
| `<Text numberOfLines={2}>` | `Text(maxLines = 2)` | **No raw strings outside `<Text>`**, and text styles do **not** inherit from `<View>`. |
| `<ScrollView contentContainerStyle={...}>` | `Column(Modifier.verticalScroll(...))` | Put child padding/`gap` on **`contentContainerStyle`**, not `style` (which styles the viewport itself). |
| `<Pressable style={({ pressed }) => [base, pressed && active]}>` | `Modifier.clickable` + pressed feedback | Style arrays merge left-to-right; falsy entries (`false`) are ignored. |
| `StyleSheet.create(...)` | Typed `Modifier` / XML styles | Numbers are unitless (like `dp`; `fontSize` scales like `sp`). |

## Key Details From Step 2

### 1. Safe Area & Status Bar
- `<SafeAreaProvider>` measures device insets once at the root (similar to a `CompositionLocalProvider` for `WindowInsets`).
- `<SafeAreaView edges={['top', 'left', 'right', 'bottom']}>` pads content away from the status bar, notch/Dynamic Island, and gesture navigation bar.
- `<StatusBar style="dark" />` (from `expo-status-bar`) sets dark system icons against our light `#F8FAFC` background.

### 2. Why `flex: 1` Matters Inside Rows
Inside a card row (`flexDirection: 'row'`), you have:
1. A fixed `10×10` status dot,
2. A text column (`body` / `cardBody`), and
3. A status pill on the right.

Without `flex: 1` on the text column, long titles or descriptions expand past the available width and push the status pill off the right edge of the card. Adding `flex: 1` lets the text column take only the remaining space and wrap cleanly at `numberOfLines={2}`.

### 3. Platform-Specific Shadows
In `StyleSheet.create(...)`:
- **Android** uses `elevation: 1`.
- **iOS** ignores `elevation` and uses `shadowColor`, `shadowOffset`, `shadowOpacity`, and `shadowRadius`.

### 4. Interactive Press Styling
```tsx
<Pressable
  style={({ pressed }) => [
    styles.card,
    pressed && styles.pressed,
  ]}
  onPress={...}
>
```
When idle, `pressed && styles.pressed` evaluates to `false` (ignored by RN). While pressed, it applies `opacity: 0.85` (and subtle `transform: [{ scale: 0.99 }]`).
