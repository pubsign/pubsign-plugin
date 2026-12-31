# pubsign-plugin

[![Plugin CI](https://github.com/pubsign/pubsign-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/pubsign/pubsign-plugin/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

The official AI coding-agent plugin to sign and verify domain authorship with [Public Sign (`_pubsign`)](https://pubsign.org).

## Requirements

- Claude Code or any Agent Marketplace-compatible coding agent

## Installation

Install directly from this repository using your agent's plugin manager (`plugins/pubsign`), or clone locally:

```sh
git clone https://github.com/pubsign/pubsign-plugin.git
```

## Included Capabilities

- **Skills:** `_pubsign` DNS anchoring, JWKS setup, and RFC 9421 middleware authoring (`skills/`)
- **Agents:** Automated domain signature auditor (`agents/pubsign-auditor.md`)
- **Commands:** Quick sign & verify workflows (`commands/`)

## Documentation & Support

- Specification & guides: https://pubsign.org
- Security disclosures: [Security Policy](https://github.com/pubsign/.github/blob/main/SECURITY.md)

## License

Apache License 2.0. See [LICENSE](LICENSE).
