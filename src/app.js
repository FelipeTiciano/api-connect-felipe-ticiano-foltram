const express = require("express");
const usersRoutes = require("./routes/usersRoutes");

const app = express();

// Middleware global para interpretar requisições com corpo em JSON.
app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).json({
    sucesso: true,
    mensagem: "API Connect está funcionando.",
    endpoints: {
      listarUsuarios: "GET /usuarios",
      buscarUsuario: "GET /usuarios/:id",
      criarUsuario: "POST /usuarios",
      atualizarUsuario: "PUT ou PATCH /usuarios/:id",
      removerUsuario: "DELETE /usuarios/:id"
    }
  });
});

app.use("/usuarios", usersRoutes);

// Tratamento de rota inexistente.
app.use((req, res) => {
  return res.status(404).json({
    sucesso: false,
    mensagem: "Endpoint não encontrado."
  });
});

module.exports = app;
