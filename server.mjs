import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 8080;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.txt': 'text/plain; charset=utf-8',
};

const STATIC_EXT_RE = /\.(js|mjs|css|json|svg|png|jpe?g|webp|ico|woff2?|glb|gltf|map|txt)$/i;

export function createStaticServer(distDir = DIST_DIR) {
  return http.createServer((req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];
    let safePath = path.normalize(rawUrl).replace(/^(\.\.[/\\])+/, '');
    if (safePath === '/' || safePath === '\\') safePath = '/index.html';

    let filePath = path.join(distDir, safePath);
    const insideDist = filePath.startsWith(distDir);
    const exists = insideDist && fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory();

    if (!exists) {
      // Return HTTP 404 for missing static assets instead of serving index.html (CWV-005)
      const isAssetRequest =
        rawUrl.startsWith('/assets/') || STATIC_EXT_RE.test(rawUrl);
      if (isAssetRequest || !insideDist) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
      // Legitimate SPA client-side routes fall back to index.html
      filePath = path.join(distDir, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const server = createStaticServer();
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Christmas Wonder Village listening on http://0.0.0.0:${PORT}`);
  });
}
