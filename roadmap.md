# Holding page refresh

- [x] Use the exact supplied emblem, new copy, and Instagram link only on the holding page.
- [x] Isolate holding-page colors and metadata; preserve the maintenance switch and consulting site.
- [x] Verify direct routes, desktop/mobile layout, metadata, and build diagnostics.

# Draft review corrections

- [x] Restore both original consulting share-image metadata entries.
- [x] Bundle the exact uploaded PNG locally and verify the production artifact and page references.

Deployment observations (configuration unchanged): the image uses a root-relative asset URL, suitable for a custom domain or root Pages site, not an unconfigured repository subpath. The existing `dist/client` Pages artifact has no `index.html`; it does not by itself include the app's SSR runtime.