---
description: Scaffold a local Ed25519 keypair, _pubsign TXT record, and /.well-known/pubsign document.
---

# Initialize Public Sign

Run `npx pubsign init <domain>` locally so the Ed25519 private key never leaves the workstation. Print the <=254-octet `_pubsign` TXT record and `/.well-known/pubsign` scaffold, then confirm live with `/check`.
