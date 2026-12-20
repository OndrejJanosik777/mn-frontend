const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function registerDjango(app) {
  const routes = /^\/(?:api\/(?:appointments|opening-hours|treatments|health)|admin|static\/admin)(?:\/|$)/;
  app.use(createProxyMiddleware(pathname => routes.test(pathname), {
    target: process.env.DJANGO_ORIGIN || 'http://127.0.0.1:8000',
    // Preserve the browser's Host so Django can verify same-origin CSRF requests.
    changeOrigin: false,
    proxyTimeout: 15000,
    onError(error, req, res) {
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ detail: 'Django ist nicht erreichbar.' }));
      } else {
        res.destroy();
      }
    },
  }));
};
