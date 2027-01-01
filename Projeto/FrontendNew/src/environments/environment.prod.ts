export const environment = {
  production: true,
  // O backend corre na mesma maquina que serve o frontend, na porta 3071
  apiUrl: `http://${window.location.hostname}:3071/catalog/`
};
