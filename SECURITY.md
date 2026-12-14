# Security Policy

## Supported versions

| Version | Supported |
|---|---|
| 1.x | ✅ |

## Reporting a vulnerability

Please **don't** open a public issue for security problems. Contact **Syed Muhammad Tayyab** through [GitHub](https://github.com/Syed-Muhammad-Tayyab) with:

- a description of the issue and its impact
- steps to reproduce it
- any suggested fix

You'll get a reply within a few days.

## Built-in protections

- Passwords hashed with bcrypt; sessions use signed JWTs
- Admin-only routes enforced on the server, not just hidden in the UI
- Login and registration are rate-limited
- Prices, sizes and stock are recalculated on the server for every order
- Helmet security headers; image uploads limited by type and size (4 MB)
- `server/.env` is git-ignored, and a random `JWT_SECRET` is generated on install

> **Before deploying:** change `ADMIN_PASSWORD`, use a strong `JWT_SECRET`, and set `CLIENT_URL` to your real domain.
