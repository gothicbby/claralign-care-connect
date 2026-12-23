# Holding page refresh

# Storefront draft

- [x] Add AJ's storefront, scoped styles, and local Focus Budget calculator.
- [x] Add the reversible storefront switch, storefront metadata, and homepage-only maintenance sitemap.
- [x] Verify unit tests, production build, direct routes, desktop/mobile preview, and plan download.

- [x] Use the exact supplied emblem, new copy, and Instagram link only on the holding page.
- [x] Isolate holding-page colors and metadata; preserve the maintenance switch and consulting site.
- [x] Verify direct routes, desktop/mobile layout, metadata, and build diagnostics.

# Draft review corrections

- [x] Restore both original consulting share-image metadata entries.
- [x] Bundle the exact uploaded PNG locally and verify the production artifact and page references.

Deployment observations (configuration unchanged): the image uses a root-relative asset URL, suitable for a custom domain or root Pages site, not an unconfigured repository subpath. The existing `dist/client` Pages artifact has no `index.html`; it does not by itself include the app's SSR runtime.
# Browser-first Desk FAQ and release staging

- [x] Add browser-first Desk FAQ and matching storefront-only search metadata.
- [x] Verify storefront in desktop/mobile browser and existing tests (6 passed); check metadata, direct routes, calculation and actual download.
- [ ] Dodo test purchase and authenticated access: blocked on test credentials, approved persistent account storage, private Desk content and test hosting.
- [x] Document exact setup and release gates; keep sales unavailable.
