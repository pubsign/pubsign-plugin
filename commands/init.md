---
description: Generate a _pubsign DNS TXT record and /.well-known/pubsign setup checklist for a domain
argument-hint: <domain>
---

Guide the user through generating a local Ed25519 keypair using WebCrypto or their runtime's standard cryptography library so the private key stays strictly local. Draft the <=254-octet `_pubsign.<domain>` TXT record and `/.well-known/pubsign` JSON scaffold, then confirm live using the MCP `inspect_dns_record` and `check_domain` tools.
