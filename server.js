const fs = require('fs');
const http = require('http');
const path = require('path');
const { execFile } = require('child_process');
const getPrimes = require('./my codes/getprimes');

const INDEX_HTML_PATH = path.join(__dirname, 'public', 'index.html');

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function parseInput(raw) {
  if (raw === undefined || raw === null || raw === '') {
    return undefined;
  }
  const trimmed = String(raw).trim();
  if (trimmed === '') {
    return raw;
  }
  const num = Number(trimmed);
  if (!Number.isNaN(num) && Number.isFinite(num)) {
    return num;
  }
  return raw;
}


const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (reqUrl.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (reqUrl.pathname === '/api/primes' && req.method === 'GET') {
    const rawN = reqUrl.searchParams.has('n') ? reqUrl.searchParams.get('n') : undefined;
    const parsed = parseInput(rawN);
    const output = getPrimes(parsed);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        input: rawN,
        result: String(output),
        isError: output instanceof Error,
      })
    );
    return;
  }

  if (reqUrl.pathname === '/api/test' && req.method === 'GET') {
    const mochaBin = require.resolve('mocha/bin/_mocha');
    const testFile = path.join(__dirname, 'code test', 'getPrimeCodeTesting.js');
    execFile(process.execPath, [mochaBin, '--no-colors', testFile], { cwd: __dirname }, (err, stdout, stderr) => {
      const combined = [stdout, stderr].filter(Boolean).join('\n').trim();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          exitCode: err ? err.code || 1 : 0,
          output: combined,
        })
      );
    });
    return;
  }

  if (reqUrl.pathname === '/' && req.method === 'GET') {
    fs.readFile(INDEX_HTML_PATH, 'utf8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to load page' }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, HOST, () => {
  console.log(`getPrimeNumbers server listening on http://${HOST}:${PORT}`);
});
