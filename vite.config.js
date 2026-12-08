import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const MIME_MAP = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.heic': 'image/jpeg', // Shopify CDN serves JPEG bytes for these .heic filenames
};

/**
 * Serves root /assets/images/ in dev/preview and copies them into dist/assets/images/ on build.
 */
function siteAssetsPlugin() {
  const assetsImagesDir = path.resolve(process.cwd(), 'assets', 'images');

  const serveMiddleware = (req, res, next) => {
    if (req.url && req.url.startsWith('/assets/images/')) {
      const filename = decodeURIComponent(req.url.replace('/assets/images/', '').split('?')[0]);
      const filePath = path.join(assetsImagesDir, filename);
      if (filePath.startsWith(assetsImagesDir) && fs.existsSync(filePath)) {
        const ext = path.extname(filename).toLowerCase();
        res.setHeader('Content-Type', MIME_MAP[ext] || 'application/octet-stream');
        fs.createReadStream(filePath).pipe(res);
        return;
      }
    }
    next();
  };

  return {
    name: 'site-assets-plugin',
    configureServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    writeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist', 'assets', 'images');
      fs.mkdirSync(outDir, { recursive: true });
      if (fs.existsSync(assetsImagesDir)) {
        for (const file of fs.readdirSync(assetsImagesDir)) {
          fs.copyFileSync(path.join(assetsImagesDir, file), path.join(outDir, file));
        }
      }
    },
  };
}

export default defineConfig({
  publicDir: false,
  plugins: [react(), siteAssetsPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});
