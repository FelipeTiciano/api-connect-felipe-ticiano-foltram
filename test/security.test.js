const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");\nconst { gzipSync } = require("node:zlib");

process.env.API_TOKEN = "test-only-token-not-for-production";

const app = require("../src/app");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server) {
    server.closeAllConnections?.();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test("a rota raiz continua pública", async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
});

test("bloqueia endpoints de usuários sem token", async () => {
  const response = await fetch(`${baseUrl}/usuarios`);
  assert.equal(response.status, 401);
});

test("bloqueia token inválido", async () => {
  const response = await fetch(`${baseUrl}/usuarios`, {
    headers: { Authorization: "Bearer token-incorreto" }
  });
  assert.equal(response.status, 401);
});

test("permite consulta com token válido", async () => {
  const response = await fetch(`${baseUrl}/usuarios`, {
    headers: { Authorization: "Bearer test-only-token-not-for-production" }
  });

  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.sucesso, true);
  assert.ok(Array.isArray(body.dados));
});

test("rejeita corpos JSON comprimidos", async () => {
  const response = await fetch(`${baseUrl}/usuarios`, {
    method: "POST",
    headers: {
      Authorization: "Bearer test-only-token-not-for-production",
      "Content-Type": "application/json",
      "Content-Encoding": "gzip"
    },
    body: gzipSync(Buffer.from(JSON.stringify({ nome: "Teste" })))
  });

  assert.equal(response.status, 415);
});

test("rejeita corpos JSON acima de 16 KB", async () => {
  const response = await fetch(`${baseUrl}/usuarios`, {
    method: "POST",
    headers: {
      Authorization: "Bearer test-only-token-not-for-production",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome: "x".repeat(17 * 1024) })
  });

  assert.equal(response.status, 413);
});
