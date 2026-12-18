---
name: pubsign-conformance
description: Test custom or third-party Public Sign implementations against all 10 Golden Conformance Vectors (POS-01 to 02, NEG-01 to 08) and pinned SHA256SUMS. Use when building or auditing a _pubsign library. Don't use for unrelated unit tests.
---

# Golden Conformance Vectors

1. Call MCP `run_conformance_vectors` or fetch `pubsign://conformance/vectors.json` (`10` deterministic vectors: `POS-01` to `02`, `NEG-01` to `08`).
2. Confirm every positive and negative vector matches expected `ok` and `error` codes, including `NEG-05` CNAME rejection, `NEG-06` Unicode/prompt-injection rejection, `NEG-07` lookalike rejection, and `NEG-08` IDNA2008 Punycode rejection.
3. Register passing independent implementations via PR to `github.com/pubsign/pubsign/blob/main/IMPLEMENTATIONS.md`.
