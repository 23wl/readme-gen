import { test } from "node:test";
import assert from "node:assert/strict";
import { generate } from "../src/index.js";

test("generate includes project name", () => {
  const out = generate({ name: "foo", description: "bar" });
  assert.match(out, /# foo/);
  assert.match(out, /bar/);
});

test("generate defaults license to MIT", () => {
  const out = generate({ name: "foo" });
  assert.match(out, /MIT/);
});
