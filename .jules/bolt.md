## 2024-06-02 - React Router + Framer Motion Code Splitting
**Learning:** When using `React.lazy` and `Suspense` for route-level code splitting with Framer Motion (`AnimatePresence`), the `Suspense` component must be placed inside of `AnimatePresence` as a direct child, and it must receive the changing `key` attribute (e.g., `location.pathname`) to ensure exit animations trigger correctly.
**Action:** Always wrap the route tree with `Suspense` directly inside `AnimatePresence` and assign the route key to `Suspense` when implementing code splitting in an animated React SPA.
