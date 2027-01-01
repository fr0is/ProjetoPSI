# ProjetoPSI

Site de reservas para três hotéis: frontend em Angular 9, backend em Express e base de dados MongoDB.

## O que é preciso

- [Node.js](https://nodejs.org) 18 ou mais recente (testado com o 22)
- MongoDB na porta 27017, instalado no PC ou em Docker:

```bash
docker run -d --name psi-mongo -p 127.0.0.1:27017:27017 mongo:7
```

## Backend (consola 1)

```bash
cd Projeto/backendNew
npm ci
npm run populate
npm start
```

Fica em http://localhost:3071. O `npm run populate` só é preciso na primeira vez: cria os hotéis, os quartos e
o utilizador de exemplo `mena@hoteispsi.com` (password `123`). Para apagar tudo e voltar ao início:
`npm run populate -- --reset`.

Para usar outra base de dados (por exemplo o MongoDB Atlas), define a variável de ambiente `MONGODB_URI` antes do
`populate` e do `start`. Não escrevas passwords no código: o repositório é público.

## Frontend (consola 2)

```bash
cd Projeto/FrontendNew
npm ci
npm start
```

Abre http://localhost:4200. Usa `npm start` / `npm run build` em vez de `ng serve` / `ng build`: o Angular 9 só
compila em Node 17+ com uma opção extra, que estes comandos já põem.

Para servir para fora do PC (por exemplo no appserver): `npm start -- --port 3021 --host 0.0.0.0 --disableHostCheck true`.
O frontend procura o backend na mesma máquina, na porta 3071.

## Testes

- Backend: `npm test` (precisa do MongoDB a correr; usa a base de dados `psi_test`, que apaga no fim)
- Frontend: `npm test`
