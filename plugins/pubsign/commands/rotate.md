---
description: Plan and stage a zero-downtime dual-key _pubsign rotation.
---

# Rotate Signing Key

Inspect current keys with MCP `inspect_dns_record`, check DNS TTL (recommend `<= 300s`), generate the replacement Ed25519 key locally, stage dual TXT + JWK overlap, and check live before retiring the old key.
