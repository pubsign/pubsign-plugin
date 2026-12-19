---
name: pubsign-setup
description: Publish _pubsign DNS TXT records (<=254 octets, DNSSEC, no CNAME) and /.well-known/pubsign JWK documents. Use when setting up Public Sign on a domain or debugging DNS propagation. Don't use for generic TLS certificates or SPF/DKIM email setup.
---

# Public Sign Setup

1. Generate an Ed25519 keypair locally using built-in `openssl` (`openssl genpkey -algorithm ed25519`) or your runtime's standard WebCrypto / `node:crypto` library. Signing keys stay strictly local to the publisher and are never sent to any remote server or MCP tool.
2. Publish a single direct TXT record at `_pubsign.<domain>` (no CNAME, <=254 octets, recommended TTL 300s to 3600s):
   `v=pubsign1; alg=ed25519; k=<base64url-32B-pubkey>; jwks=https://<domain>/.well-known/pubsign`
   For post-quantum readiness (`alg=ml-dsa-65`), anchor the 43-char base64url RFC 7638 SHA-256 key thumbprint via `kh=`.
3. Serve `/.well-known/pubsign` over HTTPS with HTTP 200 (zero redirects), RFC 9530 `Content-Digest`, RFC 9421 Ed25519 `Signature-Input` and `Signature`, `Cache-Control: no-store, no-transform`, and `Vary: Accept-Encoding`. For multi-tenant SaaS platforms, scope third-party keys under `delegated_keys[]` while keeping `/.well-known/pubsign` root-signed only.
4. Confirm live using the read-only MCP tools `inspect_dns_record`, `check_domain`, `validate_http_signature`, and `check_envelope`. Look up any error code at `https://docs.pubsign.org/errors`.
