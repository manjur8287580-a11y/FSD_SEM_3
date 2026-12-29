const http = require('http');

const PORT = 3003;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Assignment': 'Assignment 3'
    });
    return res.end('Welcome! This is the Node.js HTTP server.');
  }

  if (req.method === 'GET' && url.pathname === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60',
      'X-Assignment': 'Assignment 3'
    });
    return res.end(`<!DOCTYPE html><html><head><title>About</title></head>
      <body><h1>About This Server</h1><p>HTML response from Node.js http.createServer().</p></body></html>`);
  }

  if (req.method === 'GET' && url.pathname === '/info') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Assignment': 'Assignment 3'
    });
    return res.end(JSON.stringify({
      server: 'Node.js HTTP Server',
      method: req.method,
      url: req.url,
      httpVersion: req.httpVersion,
      userAgent: req.headers['user-agent'] || 'Not provided',
      port: PORT
    }, null, 2));
  }

  res.writeHead(404, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Assignment': 'Assignment 3'
  });
  res.end('404 Not Found: The requested route does not exist.');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
