#!/usr/bin/env node
// taali: the builder for agent-based models, served from this package on your own computer, with no network.
// Run it with: npx -p @prayas_abhinav/agentjs-core taali
// It serves the page at http://localhost:<port>/ and opens it in your browser. Nothing is counted and nothing is sent anywhere.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const SITE = fileURLToPath(new URL('../taali/app/site/', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  if (path.startsWith('..')) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(join(SITE, path || 'index.html'));
    res.writeHead(200, { 'Content-Type': TYPES[extname(path || 'index.html')] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
});

server.listen(Number(process.env.PORT) || 0, '127.0.0.1', () => {
  const url = `http://localhost:${server.address().port}/`;
  console.log(`taali is open at ${url}  (press Ctrl+C to stop)`);
  const open = process.platform === 'darwin' ? ['open', [url]] : process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : ['xdg-open', [url]];
  spawn(open[0], open[1], { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
});
