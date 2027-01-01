// O webpack 4 (Angular 9) usa MD4, que o OpenSSL 3 do Node 17+ desativa por omissao.
// Este script corre o "ng" com a opcao que o volta a ativar, em qualquer sistema operativo.
const { spawnSync } = require('child_process');

const env = { ...process.env };
if (parseInt(process.versions.node, 10) >= 17) {
  env.NODE_OPTIONS = `${env.NODE_OPTIONS || ''} --openssl-legacy-provider`.trim();
}
const resultado = spawnSync(process.execPath, [require.resolve('@angular/cli/bin/ng'), ...process.argv.slice(2)], { stdio: 'inherit', env });
process.exit(resultado.status === null ? 1 : resultado.status);
