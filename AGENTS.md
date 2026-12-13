
- Event data lives in src/lib/events.ts (types, names), src/lib/eventsAttended.ts and src/lib/eventsOrganised.ts (extras, keyed by event name); list and detail pages read from it. Why: one source for /events-attended, /events-organised and /events/:kind/:slug.
- Article cover images are CDN assets (pointers in src/assets/articles/) mapped by article link in src/lib/articleCovers.ts; a link with no entry renders the platform tile. Why: remote preview images expire or block hotlinking.
- Event cover and gallery images are CDN assets with pointers in src/assets/events/, looked up by file name in src/lib/eventsOrganised.ts. Why: same reason as article covers, remote images expire or block hotlinking.
- Public figures (member counts, sessions, countries) and the location line live in src/lib/stats.ts and are interpolated wherever they appear. Why: the same figure must never differ between pages.
- vercel.json proxies /__l5e/* to the Lovable published URL before the SPA catch-all. Why: the custom domain is served by Vercel, which otherwise returns index.html for CDN asset paths (resume PDF, covers).
