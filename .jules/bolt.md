## 2024-06-25 - React.lazy + Suspense with Framer Motion AnimatePresence
**Learning:** When combining `React.lazy` and `Suspense` for route-level code splitting with Framer Motion's `AnimatePresence`, the `Suspense` component *must* be placed inside `AnimatePresence` as a direct child, and it *must* receive the changing `key` attribute (e.g. `location.pathname`). Otherwise, exit animations will not trigger correctly when routes change.
**Action:** Always ensure the `Suspense` wrapper inside an `AnimatePresence` receives the route's key to coordinate unmounting animations appropriately.

## 2024-06-25 - Memory leak in Scroll Sequence Image Map
**Learning:** Loading hundreds of large frames into an `imagesRef.current` Map for a canvas sequence component causes high memory overhead. When the component unmounts (e.g. via route change), the Map retains references to all those `Image` objects unless explicitly cleared, which can eventually crash the browser tab.
**Action:** Always provide a cleanup function in the `useEffect` that triggers the load/render process to clear large in-memory data structures (`imagesRef.current.clear()`).
