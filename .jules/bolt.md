## 2026-04-28 - Canvas Image Sequence Memory Leak
**Learning:** Large image sequences loaded into a Map for a canvas animation persist in memory even when the React component unmounts during route changes, causing severe memory bloat and potential tab crashes.
**Action:** Always implement a cleanup function in `useEffect` to explicitly clear the Map (e.g., `imagesRef.current.clear()`) when the canvas component unmounts to free up memory.
