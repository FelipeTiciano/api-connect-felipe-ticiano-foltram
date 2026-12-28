const app = require("./app");

const PORT = process.env.PORT || 3000;
// Keep this educational API private to the computer by default.
// Set HOST explicitly only when you intentionally configure a protected deployment.
const HOST = process.env.HOST || "127.0.0.1";

if (!process.env.API_TOKEN) {
  console.error("Inicialização cancelada: configure a variável de ambiente API_TOKEN.");
  process.exit(1);
}

app.listen(PORT, HOST, () => {
  console.log(`API Connect executando em http://${HOST}:${PORT}`);
});
