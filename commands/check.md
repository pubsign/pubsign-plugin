---
description: Run an 8-point read-only _pubsign domain check via MCP.
---

# Check Domain

Call MCP `check_domain` and `inspect_dns_record` on the target domain. Report DNSSEC status, `_pubsign` TXT validity, RFC 9530 digest, RFC 9421 Ed25519 signature, advisories, and exact `fix_hint` values. Read-only.
