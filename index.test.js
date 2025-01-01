const test = require("node:test");
const assert = require("node:assert");
const { greet } = require("./index.js");

test("greet works", () => {
  assert.ok(greet().includes("app"));
});
