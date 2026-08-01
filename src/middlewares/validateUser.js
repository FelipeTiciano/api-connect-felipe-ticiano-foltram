const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUserCreate(req, res, next) {
  const { nome, email, idade, ativo } = req.body;

  const errors = [];

  if (typeof nome !== "string" || nome.trim().length < 3) {
    errors.push("O campo nome é obrigatório e deve ter pelo menos 3 caracteres.");
  }

  if (typeof email !== "string" || !emailPattern.test(email)) {
    errors.push("O campo email é obrigatório e deve ser válido.");
  }

  if (!Number.isInteger(idade) || idade < 0 || idade > 120) {
    errors.push("O campo idade deve ser um número inteiro entre 0 e 120.");
  }

  if (ativo !== undefined && typeof ativo !== "boolean") {
    errors.push("O campo ativo deve ser booleano.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: "Dados inválidos.",
      erros: errors
    });
  }

  next();
}

function validateUserUpdate(req, res, next) {
  const { nome, email, idade, ativo } = req.body;
  const errors = [];

  if (
    nome === undefined &&
    email === undefined &&
    idade === undefined &&
    ativo === undefined
  ) {
    errors.push("Informe pelo menos um campo para atualização.");
  }

  if (nome !== undefined && (typeof nome !== "string" || nome.trim().length < 3)) {
    errors.push("O campo nome deve ter pelo menos 3 caracteres.");
  }

  if (email !== undefined && (typeof email !== "string" || !emailPattern.test(email))) {
    errors.push("O campo email deve ser válido.");
  }

  if (idade !== undefined && (!Number.isInteger(idade) || idade < 0 || idade > 120)) {
    errors.push("O campo idade deve ser um número inteiro entre 0 e 120.");
  }

  if (ativo !== undefined && typeof ativo !== "boolean") {
    errors.push("O campo ativo deve ser booleano.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      sucesso: false,
      mensagem: "Dados inválidos.",
      erros: errors
    });
  }

  next();
}

module.exports = {
  validateUserCreate,
  validateUserUpdate
};
