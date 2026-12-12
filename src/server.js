// Browser Hello World (F2).
// Serves public/index.html on http://localhost:3000 and returns 404 for other URLs.
// Uses only Node.js built-in modules (NFR-5).

const http = require('http');
const fs = require('fs');
const path = require('path');

// Port 3000 by default; can be overridden with the PORT environment variable.
const PORT = process.env.PORT || 3000;

// Absolute path to the HTML page, independent of where the command is run from.
const PAGE_PATH = path.join(__dirname, '..', 'public', 'index.html');

const server = http.createServer((req, res) => {
  // Only the root URL serves the page (FR-4); everything else is a 404 (FR-5).
  if (req.method === 'GET' && req.url === '/') {
    fs.readFile(PAGE_PATH, 'utf8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Could not read the page.');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
