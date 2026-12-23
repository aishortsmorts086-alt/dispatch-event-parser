import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

test("repo ships its core docs", () => {
  for (const f of [
    "README.md",
    "LICENSE",
    "CONTRIBUTING.md",
    ".openbounty.yml",
    "docs/EVENTS.md",
  ]) {
    assert.ok(existsSync(f), `missing ${f}`);
  }
});

test("README has setup instructions", () => {
  const readme = readFileSync("README.md", "utf8").toLowerCase();
  assert.ok(readme.includes("getting started"));
});
