---
name: pubsign-setup
description: Publish _pubsign DNS TXT records (<=254 octets, DNSSEC, no CNAME) and /.well-known/pubsign JWK documents. Use when setting up Public Sign on a domain or debugging DNS propagation. Don't use for generic TLS certificates or SPF/DKIM email setup.
---

# Public Sign Setup

1. Generate an Ed25519 keypair locally (`npx pubsign init <domain>`). Signing keys stay strictly local to the publisher.
2. Publish a single direct TXT record at `_pubsign.<domain>` (no CNAME, <=254 octets, recommended TTL 300s to 3600s):
   `v=pubsign1; alg=ed25519; k=<base64url-32B-pubkey>; jwks=https://<domain>/.well-known/pubsign`
3. Serve `/.well-known/pubsign` over HTTPS with HTTP 200 (zero redirects), RFC 9530 `Content-Digest`, RFC 9421 Ed25519 `Signature-Input` and `Signature`, and `Cache-Control: no-transform`.
4. Confirm live using MCP `inspect_dns_record` and `check_domain`.
