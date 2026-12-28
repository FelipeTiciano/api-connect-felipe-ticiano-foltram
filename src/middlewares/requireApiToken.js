const crypto = require("node:crypto");

function requireApiToken(req, res, next) {
  const expectedToken = process.env.API_TOKEN;

  if (!expectedToken) {
    return res.status(503).json({
      sucesso: false,
      mensagem: "A autenticação da API não está configurada."
    });
  }

  const authorization = req.get("authorization") || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return res.status(401).json({
      sucesso: false,
      mensagem: "Informe um token Bearer válido."
    });
  }

  const received = Buffer.from(match[1], "utf8");
  const expected = Buffer.from(expectedToken, "utf8");

  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
    return res.status(401).json({
      sucesso: false,
      mensagem: "Token inválido."
    });
  }

  return next();
}

module.exports = requireApiToken;
