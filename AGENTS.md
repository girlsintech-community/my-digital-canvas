
- Event data lives in src/lib/events.ts (names plus per-event extras); list and detail pages read from it. Why: one source for /events-attended, /events-organised and /events/:kind/:slug.
- Article cover images are CDN assets (pointers in src/assets/articles/) mapped by article link in src/lib/articleCovers.ts; a link with no entry renders the platform tile. Why: remote preview images expire or block hotlinking.
