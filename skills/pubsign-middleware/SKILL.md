---
name: pubsign-middleware
description: Add RFC 9530 Content-Digest and RFC 9421 Ed25519 HTTP response signing using official Public Sign SDKs (JS/TS, Python, Go, Rust, PHP, Java). Use when integrating signing middleware. Don't use for OAuth or JWT session tokens.
---

# Public Sign HTTP Signing Middleware

Official 10/10 conformance SDKs:
- JS/TS: `npm install pubsign` (100% WebCrypto; runs on Cloudflare Workers, Vercel Edge, Next.js, Node 20+, Deno, and Bun with `.d.ts` types)
- Python: `pip install pubsign` (FastAPI, Starlette, WSGI)
- Go: `go get github.com/pubsign/pubsign-go`
- Rust: `cargo add pubsign-rs`
- PHP: `composer require pubsign/pubsign`
- Java: `org.pubsign:pubsign`

Key defaults in `v1.1.0`:
- `createPubsignSigner()` defaults to `failOpen: true` (origin never returns HTTP 500 on key hiccups), accepts 4 private key formats (PEM, `\n`-escaped PEM, base64 DER/PEM, or 32-byte base64url seed), auto-appends `Cache-Control: no-transform` + `Vary: Accept-Encoding`, and skips authenticated responses unless opted in.
- `withPubSign(fetch)` runs local-first DNS + HTTPS checks by default and supports `reportOnly: true` + `onReport` for shadow enterprise rollouts.
- Always cover `@authority`, `@path`, and `content-digest` in `Signature-Input` (plus `@query` on parameterized APIs) with `created` and `expires`. Test locally before DNS rollout with `npx pubsign dev` or MCP `validate_http_signature` (`dns_txt` override). Error reference: `https://docs.pubsign.org/errors`.
