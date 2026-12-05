import assert from "node:assert/strict";
import { test } from "node:test";
import * as prettier from "prettier";
import config from "@manuelstolze/prettier-config" with { type: "json" };

const format = (code) => prettier.format(code, { ...config, parser: "babel" });

// Builds `callSomething("aaa…", "bbb…");` with exactly `length` characters.
const callOfLength = (length) => {
  const fixed = 'callSomething("", "");'.length;
  const padding = length - fixed;
  const first = "a".repeat(Math.ceil(padding / 2));
  const second = "b".repeat(Math.floor(padding / 2));
  const line = `callSomething("${first}", "${second}");`;
  assert.equal(line.length, length);
  return { line, first, second };
};

test("the config sets only printWidth 120", () => {
  assert.deepEqual(config, { printWidth: 120 });
});

test("keeps a line of 120 characters on one line", async () => {
  const { line } = callOfLength(120);
  assert.equal(await format(line), `${line}\n`);
});

test("breaks a line longer than 120 characters", async () => {
  const { line } = callOfLength(121);
  const output = await format(line);
  assert.notEqual(output, `${line}\n`);
  assert.ok(output.split("\n").every((outputLine) => outputLine.length <= 120));
});

test("adds a trailing comma to a multi-line argument list", async () => {
  const { line, first, second } = callOfLength(121);
  assert.equal(await format(line), `callSomething(\n  "${first}",\n  "${second}",\n);\n`);
});
