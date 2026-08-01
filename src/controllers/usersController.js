const usersService = require("../services/usersService");

function list(req, res) {
  const users = usersService.listUsers();

  return res.status(200).json({
    sucesso: true,
    quantidade: users.length,
    dados: users
  });
}

function getById(req, res) {
  const id = Number(req.params.id);
  const user = usersService.findUserById(id);

  if (!user) {
    return res.status(404).json({
      sucesso: false,
      mensagem: "Usuário não encontrado."
    });
  }

  return res.status(200).json({
    sucesso: true,
    dados: user
  });
}

function create(req, res) {
  const existingUser = usersService.findUserByEmail(req.body.email);

  if (existingUser) {
    return res.status(409).json({
      sucesso: false,
      mensagem: "Já existe um usuário cadastrado com este e-mail."
    });
  }

  const newUser = usersService.createUser(req.body);

  return res.status(201).json({
    sucesso: true,
    mensagem: "Usuário criado com sucesso.",
    dados: newUser
  });
}

function update(req, res) {
  const id = Number(req.params.id);

  if (req.body.email) {
    const existingUser = usersService.findUserByEmail(req.body.email);

    if (existingUser && existingUser.id !== id) {
      return res.status(409).json({
        sucesso: false,
        mensagem: "O e-mail informado já está em uso."
      });
    }
  }

  const updatedUser = usersService.updateUser(id, req.body);

  if (!updatedUser) {
    return res.status(404).json({
      sucesso: false,
      mensagem: "Usuário não encontrado."
    });
  }

  return res.status(200).json({
    sucesso: true,
    mensagem: "Usuário atualizado com sucesso.",
    dados: updatedUser
  });
}

function remove(req, res) {
  const id = Number(req.params.id);
  const removedUser = usersService.deleteUser(id);

  if (!removedUser) {
    return res.status(404).json({
      sucesso: false,
      mensagem: "Usuário não encontrado."
    });
  }

  return res.status(200).json({
    sucesso: true,
    mensagem: "Usuário removido com sucesso.",
    dados: removedUser
  });
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove
};
