## 2024-05-24 - [Code splitting]
**Learning:** Initial page load was significantly delayed due to large JS bundle size (>900KB) causing a Vite build warning.
**Action:** Implemented React.lazy and Suspense for route-level code splitting in App.jsx. Suspense was placed as a direct child of AnimatePresence and assigned the `location.pathname` key, preserving Framer Motion's exit animations while reducing the main chunk size and improving Time to Interactive (TTI).
