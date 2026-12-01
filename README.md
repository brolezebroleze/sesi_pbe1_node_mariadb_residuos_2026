# Gestão de Resíduos Sólidos

## Descrição
API para a Prefeitura de Amparo monitorar pontos de descarte irregular de lixo, entulho e resíduos eletrônicos.

### Funcionalidades
- [RF001] CRUD de usuários
- [RF002] Login
- [RF003] CRUD de ocorrencia
- [RF004] Resumo: contagem total de resíduos tratados

## Diagrama de Classes
![Diagrama de Classes](./docs/diagrama_classes.png)

## MER DER
![MER DER](./docs/der_residuos.png)

## Tecnologias
- Node.js
- Express
- MariaDB (XAMPP)
- mysql2
- cors
- dotenv

## Estrutura
```
backend_residuos/
├── db/script.sql
├── docs/
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── models/
│   └── routes/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Passo a passo para testar
1. Instale o [Node.js](https://nodejs.org) e o XAMPP.
2. No XAMPP, inicie o **MySQL**.
3. Execute o arquivo `db/script.sql` (Shell, phpMyAdmin ou HeidiSQL). Ele apaga e recria o banco `gestao_residuos`.
4. No terminal, dentro da pasta do projeto:
```bash
npm install
npm run dev
```
5. Se o seu banco tiver senha ou outra porta, copie `.env.example` para `.env` e ajuste.
6. No Insomnia ou Postman, importe `docs/colecao_testes.json` e execute as requisições na ordem.

> Os ids `4` (usuário) e `6` (ocorrencia) valem para um banco recém-criado pelo script. Se forem diferentes, ajuste a URL.
>
> Os usuários do script usam a senha `senha123`.

## Rotas
Endereço base: `http://localhost:3000`

| Ação | Método | Rota | Body (JSON) |
|---|---|---|---|
| Cadastrar usuário | `POST` | `/usuarios/cadastrar` | `{"nome": "Maria Silva", "email": "maria@email.com", "senha": "123456"}` |
| Login | `POST` | `/usuarios/login` | `{"email": "maria@email.com", "senha": "123456"}` |
| Listar usuários | `GET` | `/usuarios/listar` | - |
| Buscar usuário | `GET` | `/usuarios/buscar/4` | - |
| Atualizar usuário | `PATCH` | `/usuarios/atualizar/4` | `{"nome": "Maria Silva Santos"}` |
| Excluir usuário | `DELETE` | `/usuarios/excluir/4` | - |
| Cadastrar (ocorrencia) | `POST` | `/ocorrencias/cadastrar` | `{"usuarioId": 1, "local": "Praça Central, 10", "tipoResiduo": "Entulho", "nivelRisco": "Medio", "status": "Novo"}` |
| Listar (ocorrencia) | `GET` | `/ocorrencias/listar` | - |
| Buscar (ocorrencia) | `GET` | `/ocorrencias/buscar/6` | - |
| Atualizar (ocorrencia) | `PATCH` | `/ocorrencias/atualizar/6` | `{"status": "Tratado"}` |
| Excluir (ocorrencia) | `DELETE` | `/ocorrencias/excluir/6` | - |
| Resumo (ocorrencia) | `GET` | `/ocorrencias/resumo` | - |

Resposta do resumo com os dados iniciais do script:
```json
{ "totalTratados": 1 }
```

## Prints dos testes

### Usuários

**Cadastrar usuário**

![Cadastrar usuário](./docs/cadastro.png)

**Login**

![Login](./docs/login.png)

**Listar usuários**

![Listar usuários](./docs/listar.png)

**Buscar usuário**

![Buscar usuário](./docs/buscar.png)

**Atualizar usuário**

![Atualizar usuário](./docs/atualizar.png)

**Excluir usuário**

![Excluir usuário](./docs/excluido.png)

### Ocorrências

**Cadastrar ocorrência**

![Cadastrar ocorrência](./docs/ocorrenciacadastro.png)

**Buscar ocorrência**

![Buscar ocorrência](./docs/buscarocorrencia.png)

**Atualizar ocorrência**

![Atualizar ocorrência](./docs/patchocorrencia.png)

**Excluir ocorrência**

![Excluir ocorrência](./docs/deleteocorrencias.png)

**Resumo (total de tratados)**

![Resumo (total de tratados)](./docs/resumo.png)
