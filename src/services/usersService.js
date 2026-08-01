const users = require("../data/users");

function listUsers() {
  return users;
}

function findUserById(id) {
  return users.find((user) => user.id === id);
}

function findUserByEmail(email) {
  return users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );
}

function createUser(data) {
  const nextId =
    users.length === 0 ? 1 : Math.max(...users.map((user) => user.id)) + 1;

  const newUser = {
    id: nextId,
    nome: data.nome.trim(),
    email: data.email.trim().toLowerCase(),
    idade: data.idade,
    ativo: data.ativo ?? true
  };

  users.push(newUser);
  return newUser;
}

function updateUser(id, data) {
  const user = findUserById(id);

  if (!user) {
    return null;
  }

  if (data.nome !== undefined) {
    user.nome = data.nome.trim();
  }

  if (data.email !== undefined) {
    user.email = data.email.trim().toLowerCase();
  }

  if (data.idade !== undefined) {
    user.idade = data.idade;
  }

  if (data.ativo !== undefined) {
    user.ativo = data.ativo;
  }

  return user;
}

function deleteUser(id) {
  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return null;
  }

  const [removedUser] = users.splice(index, 1);
  return removedUser;
}

module.exports = {
  listUsers,
  findUserById,
  findUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
