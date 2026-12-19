# Public Sign Plugin (`pubsign/pubsign-plugin`)

Sign and check domain authorship with `_pubsign`.

Official cross-platform plugin bundle for **Claude**, **ChatGPT**, **Codex**, **Cursor**, and **Antigravity**, powered by the zero-auth remote MCP server at `https://mcp.pubsign.org/mcp` (`v1.1.0`).

## Included
- **Connector:** `https://mcp.pubsign.org/mcp` (7 read-only model tools including `check_envelope`, 2 interactive MCP Apps views, 2 app-only UI tools, 6 resources including `pubsign://compliance/framework-map.json`, 3 prompts, zero auth, zero write/delete tools)
- **Skills (5):** `pubsign-setup`, `pubsign-middleware`, `pubsign-key-rotation`, `pubsign-conformance`, `pubsign-security`
- **Commands (4):** `/check`, `/init`, `/rotate`, `/conformance`
- **Agents (3):** `pubsign-auditor`, `dns-key-architect`, `conformance-reviewer`

## License
Apache-2.0
