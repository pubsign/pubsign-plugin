---
name: pubsign-key-rotation
description: Plan zero-downtime dual-key _pubsign rotations and emergency key revocations (draft-heggie-pubsign-01 Section 8). Use when rotating Ed25519 keys or responding to key compromise. Don't use for OAuth token rotation.
---

# Key Rotation & Emergency Revocation

## Planned Zero-Downtime Rotation
1. Lower `_pubsign.<domain>` DNS TTL to `300` seconds before rotating.
2. Add the new Ed25519 JWK to `/.well-known/pubsign` AND publish a second `v=pubsign1` TXT record at `_pubsign.<domain>`.
3. Switch signing middleware to the new `kid`, wait 2x DNS TTL, then remove the old TXT record.

## Emergency Compromise Runbook
1. Remove the compromised `_pubsign` TXT record immediately.
2. Add the compromised `kid` to `revoked_kids` (or mark `status: "revoked"`) in `/.well-known/pubsign` and publish a fresh key.
3. Confirm with MCP `inspect_dns_record` and `check_domain`.
