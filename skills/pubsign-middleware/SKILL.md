---
name: pubsign-middleware
description: Add RFC 9530 Content-Digest and RFC 9421 Ed25519 HTTP response signing using official Public Sign SDKs (JS/TS, Python, Go, Rust, PHP, Java). Use when integrating signing middleware. Don't use for OAuth or JWT session tokens.
---

# Public Sign HTTP Signing Middleware

Official 10/10 conformance SDKs:
- JS/TS: `npm install pubsign` (Next.js, Cloudflare Workers, Express, Node)
- Python: `pip install pubsign` (FastAPI, Starlette, WSGI)
- Go: `go get github.com/pubsign/pubsign-go`
- Rust: `cargo add pubsign-rs`
- PHP: `composer require pubsign/pubsign`
- Java: `org.pubsign:pubsign`

Always cover `@authority`, `@path`, and `content-digest` in `Signature-Input`, set `created` and `expires`, and include `Cache-Control: no-transform` so CDNs do not break SHA-256 digests. Test locally before DNS rollout with MCP `validate_http_signature` (`dns_txt` override).
