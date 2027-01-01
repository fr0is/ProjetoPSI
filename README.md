# ProjetoPSI

Site de reservas para três hotéis: frontend em Angular 9, backend em Express e base de dados MongoDB.

## Arrancar a app pela primeira vez

### 1. Instalar o que é preciso

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org) 18 ou mais recente (testado com o 22)
- MongoDB, de **uma** destas formas:
  - [MongoDB Community Server](https://www.mongodb.com/try/download/community) instalado no PC, a correr como serviço; ou
  - [Docker](https://www.docker.com/products/docker-desktop/), com este comando:

    ```bash
    docker run -d --name psi-mongo -p 127.0.0.1:27017:27017 mongo:7
    ```

### 2. Descarregar o projeto

```bash
git clone https://github.com/fr0is/ProjetoPSI.git
cd ProjetoPSI
```

### 3. Backend (consola 1)

A partir da pasta `ProjetoPSI`:

```bash
cd Projeto/backendNew
npm ci
npm run populate
npm start
```

O `populate` cria os hotéis, os quartos e os utilizadores de exemplo. Está pronto quando aparecer
`Backend a correr em port 3071`. Deixa esta consola aberta.

### 4. Frontend (consola 2)

Abre outra consola, também na pasta `ProjetoPSI`:

```bash
cd Projeto/FrontendNew
npm ci
npm start
```

Está pronto quando aparecer `Compiled successfully`.

### 5. Abrir o site

Vai a http://localhost:4200. Podes criar uma conta (o email tem de acabar em `@hoteispsi.com`) ou entrar com
`mena@hoteispsi.com` e a password `123`.

## Arrancar das vezes seguintes

1. Confirma que o MongoDB está a correr (com Docker: `docker start psi-mongo`).
2. Consola 1: `cd Projeto/backendNew` e `npm start`.
3. Consola 2: `cd Projeto/FrontendNew` e `npm start`.

Para parar, faz `Ctrl+C` em cada consola (e `docker stop psi-mongo`, se usares Docker).

## Problemas comuns

| O que acontece | O que fazer |
| --- | --- |
| `MongoDB connection error` ou `ECONNREFUSED 127.0.0.1:27017` | O MongoDB não está a correr. Arranca-o e volta a fazer `npm start`. |
| O site abre, mas não mostra hotéis | Confirma que o backend está a correr e que já fizeste `npm run populate`. |
| `A base de dados ja tem hoteis` | O `populate` já foi feito; segue para o `npm start`. |
| `Port 3071 is already in use` | O backend já está aberto noutra consola. Fecha-o primeiro. |
| `ERR_OSSL_EVP_UNSUPPORTED` | Usaste `ng serve` ou `ng build`. Usa `npm start` ou `npm run build`. |

## Outras opções

- **Recomeçar do zero:** `npm run populate -- --reset`, no backend. Apaga todos os dados, incluindo contas e reservas.
- **Usar outra base de dados** (por exemplo o MongoDB Atlas): define a variável de ambiente `MONGODB_URI` na consola
  do backend, antes do `populate` e do `start`. Não escrevas passwords no código: o repositório é público.
  - Linux/macOS: `export MONGODB_URI="mongodb+srv://..."`
  - Windows (PowerShell): `$env:MONGODB_URI="mongodb+srv://..."`
- **Abrir o site a outras máquinas** (por exemplo no appserver), no frontend:
  `npm start -- --port 3021 --host 0.0.0.0 --disableHostCheck true`.
  O frontend procura o backend na mesma máquina, na porta 3071.

## Testes

- Backend: `npm test` (precisa do MongoDB a correr; usa a base de dados `psi_test`, que apaga no fim)
- Frontend: `npm test`
