# API Connect

API REST básica para gerenciamento de usuários, desenvolvida com Node.js e Express.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação

No terminal, entre na pasta do projeto e execute:

```bash
npm install
```

## Execução

Ambiente normal:

```bash
npm start
```

Ambiente de desenvolvimento com reinicialização automática:

```bash
npm run dev
```

O servidor ficará disponível em:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/usuarios` | Listar todos os usuários |
| GET | `/usuarios/:id` | Buscar usuário por ID |
| POST | `/usuarios` | Cadastrar um usuário |
| PUT | `/usuarios/:id` | Atualizar um usuário |
| PATCH | `/usuarios/:id` | Atualizar parcialmente um usuário |
| DELETE | `/usuarios/:id` | Remover um usuário |

## Exemplo para cadastro

```json
{
  "nome": "Felipe Silva",
  "email": "felipe@email.com",
  "idade": 22,
  "ativo": true
}
```

## Principais códigos HTTP

- `200 OK`: consulta, atualização ou exclusão realizada com sucesso.
- `201 Created`: usuário criado com sucesso.
- `400 Bad Request`: dados inválidos.
- `404 Not Found`: usuário ou endpoint não encontrado.
- `409 Conflict`: e-mail já cadastrado.

## Observação

Os dados são armazenados temporariamente em um array em memória. Ao reiniciar o servidor, as alterações são descartadas.
