const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

const platformProxy = createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  ws: true,
  onProxyReq: (proxyReq, req) => {
    console.log(`[To Platform] --> ${req.url}`);
  }
});

const portalProxy = createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  ws: true,
  onProxyReq: (proxyReq, req) => {
    console.log(`[To Portal]   --> ${req.url}`);
  }
});

app.use((req, res, next) => {
  if (req.url.startsWith('/platform')) {
    return platformProxy(req, res, next);
  }
  if (req.url.startsWith('/portal')) {
    return portalProxy(req, res, next);
  }
  
  if (req.url === '/') {
    return res.redirect('/portal');
  }
  
  next();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 PROXY SERVER STARTED ON PORT ${PORT}`);
  console.log(`🔗 Editor Platform: http://localhost:${PORT}/platform`);
  console.log(`🔗 Editor Portal:   http://localhost:${PORT}/portal`);
  console.log(`💡 LocalStorage is now SHARED between both apps!\n`);
});