---
name: pubsign-middleware
description: Add RFC 9530 Content-Digest and RFC 9421 Ed25519 HTTP response signing using standard WebCrypto or Public Sign SDK guides. Use when integrating signing middleware. Don't use for OAuth or JWT session tokens.
---

# Public Sign HTTP Signing Middleware

Public Sign uses standard RFC 9530 (`Content-Digest: sha-256=:<base64>:`) and RFC 9421 (`Signature-Input`, `Signature`) Ed25519 headers, implementable directly with built-in WebCrypto (`crypto.subtle`) or the official open-source reference libraries documented at `https://docs.pubsign.org/sdks` (JavaScript/TypeScript, Python, Go, Rust, PHP, Java).

Key implementation defaults:
- Sign public responses fail-open (`failOpen: true`) so missing keys never cause HTTP 500 outages, auto-append `Cache-Control: no-transform` and `Vary: Accept-Encoding`, and skip authenticated responses (`Authorization`, `Cookie`, `Set-Cookie`) unless explicitly opted in.
- Run verifier checks locally against DNS and the target HTTPS origin with optional `reportOnly: true` shadow mode during rollout.
- Always cover `@authority`, `@path`, and `content-digest` in `Signature-Input` (plus `@query` on parameterized APIs) with `created` and `expires`. Test before DNS rollout using MCP `validate_http_signature` (`dns_txt` override). Error reference: `https://docs.pubsign.org/errors`.
