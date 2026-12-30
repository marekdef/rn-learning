# Step 03: Components, Props, State & Effects

> Android / Kotlin / Jetpack Compose → React Native walkthrough for reusable components, TypeScript types, `useState`, derived state, and `useEffect`.

## Quick Reference Table

| React Native / TypeScript | Android / Kotlin / Compose | Key Takeaway |
| --- | --- | --- |
| `type StepStatus = 'done' \| 'active' \| 'next'` + `Record<StepStatus, ...>` | `enum class` + exhaustive `when` | Adding a union member triggers a compile error wherever a `Record` or `switch` misses it. |
| Typed props + callbacks (`StatCardProps`, `StepCardProps`) | `@Composable` params + state hoisting | Data flows **down** via props; events flow **up** via callback props. |
| `useState` + `{ ...step, status: nextStatus }` | `remember { mutableStateOf(...) }` + `.copy()` | Never mutate state objects/arrays in place — React compares references (`Object.is`). |
| Derived `const` values computed during render | `derivedStateOf` / computed property | Avoid duplicating derived counts/lists in extra `useState`. |
| `useEffect(..., [statusBanner])` + cleanup `return () => clearTimeout(...)` | `LaunchedEffect(key)` + `DisposableEffect` | Cleanup cancels the previous timer on rapid taps and on unmount. |
| `<StepCard key={step.id} ... />` | `key(step.id)` / `DiffUtil` item ID | Gives React stable row identity across filtering and reordering. |

---

## 1. Domain Model & Exhaustive Lookup — [`src/types/learning.ts`](../src/types/learning.ts)

- **String literal unions** (`StepStatus`, `StatusFilter`): TypeScript's lightweight equivalent of a Kotlin `enum class`. Unions compose cleanly: `export type StatusFilter = 'all' | StepStatus;`.
- **Data shape** (`LearningStep`): plays the role of a Kotlin `data class`.
- **Exhaustive map** (`STATUS_META: Record<StepStatus, ...>`): guarantees at compile time that every `StepStatus` has a label, dot color, pill background, and text color — eliminating the duplicated `done*` / `active*` / `next*` styles from Step 2.
- **Pure helper** (`getNextStatus`): cycles `'next' → 'active' → 'done' → 'next'`.

Seed data lives separately in [`src/data/initialSteps.ts`](../src/data/initialSteps.ts) so UI files stay focused on presentation and state.

---

## 2. Stateless Reusable Components

Both components hold **no state** — they render from props and report events upward via callbacks (same unidirectional data flow as Jetpack Compose):

- **[`src/components/StatCard.tsx`](../src/components/StatCard.tsx)**
  - React always passes a single `props` object; `{ label, count, accentColor, selected, onPress }` uses JS **destructuring** to unpack its fields in the parameter list.
  - Combines static `StyleSheet` rules with a dynamic inline style when active:
    `selected && { borderColor: accentColor, backgroundColor: '#F0F7FF' }`.
- **[`src/components/StepCard.tsx`](../src/components/StepCard.tsx)**
  - Reads `const meta = STATUS_META[step.status]` so the dot, pill background, label, and text color always match.
  - Reports taps upward via `onPress={() => onToggleStatus(step.id)}`.
  - Applies `styles.titleDone` (muted color + strikethrough) conditionally when `step.status === 'done'`.

---

## 3. State, Derived Values & Side Effects — [`App.tsx`](../App.tsx)

### State (`useState`)
```tsx
type StatusBanner = {
  id: number;
  message: string;
};

const [steps, setSteps] = useState<LearningStep[]>(INITIAL_STEPS);
const [filter, setFilter] = useState<StatusFilter>('all');
const [statusBanner, setStatusBanner] = useState<StatusBanner | null>(null);
const bannerIdRef = useRef(0);
```
- Analogous to `var steps by remember { mutableStateOf(...) }`.
- Calling `setSteps(...)` schedules a re-render (like Compose recomposition).
- **Rule of Hooks:** always call hooks at the top level of the component, never inside `if` or loops — React identifies hooks by call order (similar to Compose's slot table).
- **Why `{ id, message }` instead of a plain `string`?** React compares state and `useEffect` dependencies with `Object.is`. If the user taps **Reset Progress** twice with the same message string, a plain string wouldn't change and the 2.5s timeout wouldn't restart. Incrementing `bannerIdRef.current` creates a fresh object identity every time without triggering an extra render for the counter itself.

### Side Effects & Cleanup (`useEffect`)
```tsx
useEffect(() => {
  if (statusBanner === null) {
    return;
  }

  const timerId = setTimeout(() => {
    setStatusBanner(null);
  }, 2500);

  return () => clearTimeout(timerId);
}, [statusBanner]);
```
- The dependency array **`[statusBanner]`** works like `LaunchedEffect(statusBanner)`: the effect runs after render whenever `statusBanner` changes.
- The returned cleanup function **`() => clearTimeout(timerId)`** cancels the previous timer before starting a new one (and on unmount), so rapid taps keep the latest banner visible for the full 2.5s without leaking timers.

### Derived State (No Extra `useState`)
`doneCount`, `activeCount`, `nextCount`, `visibleSteps`, and `sectionTitle` are plain `const` values computed on every render from `steps` and `filter`. Storing them in separate `useState` calls would risk them drifting out of sync.

### Immutable Updates & Functional Updaters
```tsx
const updatedSteps = steps.map((step) =>
  step.id === id ? { ...step, status: nextStatus } : step
);
```
- `{ ...step, status: nextStatus }` is the JS/TS equivalent of Kotlin's `step.copy(status = nextStatus)`. Mutating `target.status` directly won't trigger a re-render because React compares object references.
- `setFilter((prev) => (prev === target ? 'all' : target))` uses the **functional updater** form to compute cleanly from the latest queued state.

### Conditional Rendering, `hitSlop` & Keys
- `{statusBanner !== null && (...)}` — always use an explicit boolean guard in JSX. Writing `{count && <Text>...</Text>}` crashes in React Native when `count` is `0` because `0 && ...` evaluates to `0`, and raw numbers cannot sit outside `<Text>`.
- `hitSlop={8}` expands the tap target of the small `"Show All"` link by 8dp on all sides without changing visual layout.
- `visibleSteps.map((step) => <StepCard key={step.id} ... />)` gives each card a stable identity across filtering and state updates.
