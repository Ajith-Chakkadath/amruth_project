# StayNex Release Readiness

Do not approve production go-live until all critical P0 security bugs are closed and verified:

- BUG-001: Preview redirect must reject absolute and protocol-relative URLs.
- BUG-002: Draft preview must require an authenticated admin session and include a disable path.
- BUG-003: Seeding must require a unique strong admin password and must not document known credentials.
- BUG-012: Public and seeded content must use StayNex-only branding.

Before release, run and pass:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
