const http = require('node:http');

const PORT = Number(process.env.PORT) || 3000;

function createApp() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ status: 'ok' }));
      return;
    }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end('<!doctype html><html lang="es"><meta charset="utf-8"><title>Hola, mundo</title><body><h1>¡Hola, mundo!</h1><p>Aplicación desplegada con CI/CD.</p></body></html>');
  });
}

if (require.main === module) {
  createApp().listen(PORT, '0.0.0.0', () => console.log(`Aplicación disponible en el puerto ${PORT}`));
}

module.exports = { createApp };
