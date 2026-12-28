const express = require("express");
const usersRoutes = require("./routes/usersRoutes");
const requireApiToken = require("./middlewares/requireApiToken");

const app = express();

app.disable("x-powered-by");

// Limite reduzido para evitar requisições JSON desnecessariamente grandes.
// This API does not need compressed request bodies. Disabling inflation also\n// avoids the body-parser compressed-body denial-of-service issue in older versions.\napp.use(express.json({ limit: "16kb", inflate: false }));

app.get("/", (req, res) => {
  return res.status(200).json({
    sucesso: true,
    mensagem: "API Connect está funcionando.",
    autenticacao: "Bearer token obrigatório nos endpoints /usuarios.",
    endpoints: {
      listarUsuarios: "GET /usuarios",
      buscarUsuario: "GET /usuarios/:id",
      criarUsuario: "POST /usuarios",
      atualizarUsuario: "PUT ou PATCH /usuarios/:id",
      removerUsuario: "DELETE /usuarios/:id"
    }
  });
});

app.use("/usuarios", requireApiToken, usersRoutes);

// Tratamento de rota inexistente.
app.use((req, res) => {
  return res.status(404).json({
    sucesso: false,
    mensagem: "Endpoint não encontrado."
  });
});

module.exports = app;
