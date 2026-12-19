---
name: pubsign-setup
description: Publish _pubsign DNS TXT records (<=254 octets, DNSSEC, no CNAME) and /.well-known/pubsign JWK documents. Use when setting up Public Sign on a domain or debugging DNS propagation. Don't use for generic TLS certificates or SPF/DKIM email setup.
---

# Public Sign Setup

1. Test locally first with `npx pubsign dev` (127.0.0.1 zero-DNS simulator; ephemeral key lives in RAM only).
2. Generate an Ed25519 keypair locally (`npx pubsign init <domain> --provider cloudflare|route53|vercel|terraform`). Add `--kh` to preview the 43-char SHA-256 `kh=` key-thumbprint DNS anchor for post-quantum readiness (`alg=ml-dsa-65`). Signing keys stay strictly local to the publisher.
3. Publish a single direct TXT record at `_pubsign.<domain>` (no CNAME, <=254 octets, recommended TTL 300s to 3600s):
   `v=pubsign1; alg=ed25519; k=<base64url-32B-pubkey>; jwks=https://<domain>/.well-known/pubsign`
4. Serve `/.well-known/pubsign` over HTTPS with HTTP 200 (zero redirects), RFC 9530 `Content-Digest`, RFC 9421 Ed25519 `Signature-Input` and `Signature`, `Cache-Control: no-store, no-transform`, and `Vary: Accept-Encoding`. For multi-tenant SaaS platforms, scope third-party keys under `delegated_keys[]` while keeping `/.well-known/pubsign` root-signed only.
5. Confirm live using MCP `inspect_dns_record`, `check_domain`, `check_envelope` (with optional RFC 9162 `witness_proof`), or `npx pubsign doctor <domain> --verbose`. Look up any error code at `https://docs.pubsign.org/errors`.
