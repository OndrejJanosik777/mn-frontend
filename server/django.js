const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function registerDjango(app) {
  const target = new URL(process.env.DJANGO_ORIGIN || 'https://mn-backend-eu-6e4ca3dacdbc.herokuapp.com').origin;
  const routes = /^\/(?:api\/(?:appointments|opening-hours|treatments|health)|admin|static\/admin)(?:\/|$)/;
  app.use(createProxyMiddleware(pathname => routes.test(pathname), {
    target,
    changeOrigin: true,
    onProxyReq(proxyReq, req) {
      // Only translate the browser's own origin. Django must reject foreign origins.
      const origin = req.headers.origin;
      if (origin && origin === req.protocol + '://' + req.headers.host) {
        proxyReq.setHeader('origin', target);
      }
    },
    onProxyRes(response) {
      const location = response.headers.location;
      if (location?.startsWith(target + '/admin/')) {
        response.headers.location = location.slice(target.length);
      }
    },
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
