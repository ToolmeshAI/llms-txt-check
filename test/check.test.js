import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { checkLlmsTextFile, checkLlmsTextSource } from "../src/check.js";

test("passes a well-formed llms.txt file", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "llms-good-"));
  const filePath = path.join(dir, "llms.txt");

  await writeFile(
    filePath,
    `# ToolmeshAI\n\nPractical MCP and agent tooling for operators.\n\n## Docs\n- [README](https://github.com/ToolmeshAI/docs-to-context)\n\n## Examples\n- [Smoke test](https://github.com/ToolmeshAI/mcp-smoke-test)\n`,
    "utf8",
  );

  const result = await checkLlmsTextFile(filePath);

  assert.equal(result.ok, true);
  assert.equal(result.errors.length, 0);
  assert.equal(result.warnings.length, 0);
});

test("flags duplicate headings, malformed links, and out-of-order sections", async () => {
  const result = await checkLlmsTextSource(
    `# Broken Repo\n\nShort summary.\n\n## Examples\nBroken [link](missing-closing\n\n## Docs\n- [Guide](https://example.com/guide)\n\n## Docs\n- [Another](https://example.com/another)\n`,
    { filePath: "llms.txt" },
  );

  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /Malformed markdown link/);
  assert.match(result.errors.join("\n"), /Duplicate heading: Docs/);
  assert.match(result.warnings.join("\n"), /Section order/);
});

test("fails when the summary paragraph after the title is missing", async () => {
  const result = await checkLlmsTextSource(
    `# Empty Intro\n\n## Docs\n- [Guide](https://example.com/guide)\n`,
    { filePath: "llms.txt" },
  );

  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /Summary paragraph/);
});

test("throws a readable error when the file does not exist", async () => {
  await assert.rejects(
    () => checkLlmsTextFile("/tmp/does-not-exist-llms.txt"),
    /Could not read llms.txt file/,
  );
});
