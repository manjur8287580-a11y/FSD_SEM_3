# Assignment 3 – Static File & Custom Header Server

Run `npm start`, then visit:
- `http://localhost:3003/` – plain text with status 200
- `http://localhost:3003/about` – HTML with custom headers
- `http://localhost:3003/info` – JSON server/request metadata
- Any other path – 404 Not Found

Uses only Node.js built-in `http` module and `res.writeHead()` / `res.end()`.
