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

## Configuração de segurança

A API exige um token Bearer para todos os endpoints de usuários. O servidor não inicia se `API_TOKEN` não estiver configurado.

Gere um token aleatório com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

No PowerShell, configure-o na sessão atual (substitua pelo token gerado):

```powershell
$env:API_TOKEN = "COLE_SEU_TOKEN_AQUI"
```

Não coloque o token no código, no README ou no Git. A variável configurada dessa forma vale apenas para a janela atual do terminal.

A API limita corpos JSON a 16 KB e rejeita requisições comprimidas (`Content-Encoding`). Como a aplicação não precisa receber corpos comprimidos, isso também reduz a exposição ao problema de negação de serviço corrigido nas versões recentes do `body-parser`. O lockfile foi atualizado para `body-parser` 2.4.0 e `qs` 6.17.2.

## Execução

Ambiente normal:

```bash
npm start
```

Ambiente de desenvolvimento com reinicialização automática:

```bash
npm run dev
```

Por padrão, o servidor escuta somente em `127.0.0.1` (localhost), não na rede. Não altere `HOST` para `0.0.0.0` sem configurar uma implantação protegida, HTTPS e controles adicionais.

## Endpoints

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/usuarios` | Listar todos os usuários |
| GET | `/usuarios/:id` | Buscar usuário por ID |
| POST | `/usuarios` | Cadastrar um usuário |
| PUT | `/usuarios/:id` | Atualizar um usuário |
| PATCH | `/usuarios/:id` | Atualizar parcialmente um usuário |
| DELETE | `/usuarios/:id` | Remover um usuário |

Todos os endpoints acima exigem o cabeçalho:

```http
Authorization: Bearer SEU_TOKEN
```

Exemplo:

```bash
curl -H "Authorization: Bearer SEU_TOKEN" http://127.0.0.1:3000/usuarios
```

A rota raiz `GET /` permanece pública apenas como verificação básica de disponibilidade.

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
- `401 Unauthorized`: token ausente ou inválido.
- `404 Not Found`: usuário ou endpoint não encontrado.
- `409 Conflict`: e-mail já cadastrado.
- `413 Payload Too Large`: corpo da requisição acima de 16 KB.
- `503 Service Unavailable`: token não configurado no ambiente da aplicação.

## Testes

Execute os testes automatizados de autenticação e limites de requisição com:

```bash
npm test
```

Os testes usam o executor nativo do Node.js e não adicionam dependências.

## Observação

Os dados são armazenados temporariamente em um array em memória. Ao reiniciar o servidor, as alterações são descartadas. Esta é uma API de estudo, não uma implantação pronta para receber dados reais.
