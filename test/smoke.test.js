// Automated smoke tests for Learn-Test2 (uses only Node.js built-in modules).
// Run locally or in GitHub Actions with: npm test

const assert = require('assert');
const { execFileSync, spawn } = require('child_process');
const http = require('http');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const INDEX = path.join(ROOT, 'src', 'index.js');
const SERVER = path.join(ROOT, 'src', 'server.js');

function get(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => resolve({ status: res.statusCode, body }));
      })
      .on('error', reject);
  });
}

async function run() {
  // 1. Default console greeting (F1)
  const outDefault = execFileSync(process.execPath, [INDEX], { encoding: 'utf8' }).trim();
  assert.strictEqual(outDefault, 'Hello, World!', 'Default greeting should be Hello, World!');
  console.log('PASS: F1 default greeting');

  // 2. Custom name greeting (F3)
  const outCustom = execFileSync(process.execPath, [INDEX, 'Bob'], { encoding: 'utf8' }).trim();
  assert.strictEqual(outCustom, 'Hello, Bob!', 'Custom greeting should be Hello, Bob!');
  console.log('PASS: F3 custom name greeting');

  // 3. Web server checks (F2) on a dedicated test port
  const port = 3100;
  const server = spawn(process.execPath, [SERVER], {
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  try {
    // Wait briefly for the server to start listening
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Server did not start in time')), 5000);
      server.stdout.once('data', () => {
        clearTimeout(timeout);
        resolve();
      });
      server.once('error', (err) => {
        clearTimeout(timeout);
        reject(err);
      });
    });

    const home = await get(`http://localhost:${port}/`);
    assert.strictEqual(home.status, 200, 'GET / should return 200');
    assert.ok(home.body.includes('<h1>Hello, World!</h1>'), 'GET / should include heading');
    console.log('PASS: F2 GET / returns 200 with Hello, World!');

    const missing = await get(`http://localhost:${port}/does-not-exist`);
    assert.strictEqual(missing.status, 404, 'Unknown route should return 404');
    console.log('PASS: F2 unknown route returns 404');
  } finally {
    server.kill();
  }

  console.log('All tests passed.');
}

run().catch((err) => {
  console.error('TEST FAILED:', err.message);
  process.exit(1);
});
