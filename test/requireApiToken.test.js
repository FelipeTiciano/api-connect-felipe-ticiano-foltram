const { test } = require("node:test");
const assert = require("node:assert/strict");
const requireApiToken = require("../src/middlewares/requireApiToken");

function invoke(token, authorization) {
  if (token === undefined) {
    delete process.env.API_TOKEN;
  } else {
    process.env.API_TOKEN = token;
  }

  let statusCode;
  let nextCalled = false;
  const req = { get: () => authorization };
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json() {
      return this;
    }
  };

  requireApiToken(req, res, () => {
    nextCalled = true;
  });

  return { statusCode, nextCalled };
}

test("rejects requests when API_TOKEN is not configured", () => {
  const result = invoke(undefined, "Bearer any-token");
  assert.equal(result.statusCode, 503);
  assert.equal(result.nextCalled, false);
});

test("rejects requests without a Bearer token", () => {
  const result = invoke("test-secret", undefined);
  assert.equal(result.statusCode, 401);
  assert.equal(result.nextCalled, false);
});

test("rejects an invalid token", () => {
  const result = invoke("test-secret", "Bearer wrong-secret");
  assert.equal(result.statusCode, 401);
  assert.equal(result.nextCalled, false);
});

test("accepts the configured token", () => {
  const result = invoke("test-secret", "Bearer test-secret");
  assert.equal(result.statusCode, undefined);
  assert.equal(result.nextCalled, true);
});
