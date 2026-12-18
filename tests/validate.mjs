import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const pj = JSON.parse(readFileSync("plugin.json", "utf8"));
const cpj = JSON.parse(readFileSync(".claude-plugin/plugin.json", "utf8"));
const mj = JSON.parse(readFileSync("mcp.json", "utf8"));

assert.equal(pj.version, "1.0.0");
assert.equal(cpj.version, "1.0.0");
assert.equal(mj.mcpServers.pubsign.url, "https://mcp.pubsign.org/mcp");
assert.equal(mj.mcpServers.pubsign.extensions["com.openai"].auth.type, "none");

const taglineWords = pj.extensions["com.openai"].interface.shortDescription.trim().split(/\s+/).length;
const descWords = pj.description.trim().split(/\s+/).length;
assert.ok(taglineWords <= 8, `Tagline too long: ${taglineWords} words`);
assert.ok(descWords <= 28, `Description too long: ${descWords} words`);

for (const p of [
  "assets/icon.png", "assets/icon-dark.png",
  "skills/pubsign-setup/SKILL.md", "skills/pubsign-middleware/SKILL.md",
  "skills/pubsign-key-rotation/SKILL.md", "skills/pubsign-conformance/SKILL.md",
  "skills/pubsign-security/SKILL.md",
  "commands/check.md", "commands/init.md", "commands/rotate.md", "commands/conformance.md",
  "agents/pubsign-auditor.md", "agents/dns-key-architect.md", "agents/conformance-reviewer.md"
]) {
  assert.ok(existsSync(p), `Missing required file: ${p}`);
}
console.log("pubsign-plugin validation PASSED:", { taglineWords, descWords, version: pj.version });
