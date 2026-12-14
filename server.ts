import fs from 'fs';
import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createApp, attachErrorHandler } from './src/server/app';
import { config } from './src/server/config';
import { logger } from './src/server/logger';
import { resolveRequestOrigin, rewriteHtmlOrigin } from './src/server/ogMeta';

async function startServer() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const publicDir = path.resolve(process.cwd(), 'public');
  const distIndex = path.join(distDir, 'index.html');
  const devIndex = path.resolve(process.cwd(), 'index.html');
  const isApiOnly = process.env.API_ONLY === 'true';
  const hasFrontend = !isApiOnly && (config.nodeEnv !== 'production' || fs.existsSync(distIndex));

  const app = createApp({ serveFrontend: hasFrontend });

  if (hasFrontend) {
    // Explicit high-compatibility handler for WhatsApp / Meta / Social OG preview image
    app.get('/og-offer-preview.jpg', (_req, res, next) => {
      const candidates = [
        path.join(distDir, 'og-offer-preview.jpg'),
        path.join(publicDir, 'og-offer-preview.jpg'),
      ];
      const filePath = candidates.find((p) => fs.existsSync(p));
      if (!filePath) return next();

      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      return res.sendFile(filePath);
    });

    if (config.nodeEnv !== 'production') {
      // Development: attach Vite middleware + dynamic OpenGraph origin injection for social crawlers
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'custom',
      });
      app.use(vite.middlewares);

      app.use('*', async (req, res, next) => {
        if (req.method !== 'GET' || req.originalUrl.startsWith('/api')) {
          return next();
        }
        try {
          const rawHtml = fs.readFileSync(devIndex, 'utf8');
          const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
          const liveOrigin = resolveRequestOrigin(req);
          const finalHtml = rewriteHtmlOrigin(transformed, liveOrigin);
          res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
        } catch (err) {
          vite.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    } else {
      // Production with built frontend: serve static assets and dynamically rewrite OG origin in index.html
      app.use(express.static(distDir, { index: false }));
      const cachedProdHtml = fs.readFileSync(distIndex, 'utf8');
      app.get('*', (req, res) => {
        const liveOrigin = resolveRequestOrigin(req);
        const finalHtml = rewriteHtmlOrigin(cachedProdHtml, liveOrigin);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(finalHtml);
      });
    }
    attachErrorHandler(app);
  }

  const server = app.listen(config.port, '0.0.0.0', () => {
    logger.info(`[BUILD WITH HARI] ${hasFrontend ? 'Full-stack website' : 'Backend API service'} running at http://0.0.0.0:${config.port}`, {
      port: config.port,
      environment: config.nodeEnv,
      serveFrontend: hasFrontend,
    });
  });

  // Graceful shutdown handling
  const shutdown = (signal: string) => {
    logger.info(`Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      logger.info('HTTP server closed cleanly.');
      process.exit(0);
    });

    // Force exit if connections take too long to close
    setTimeout(() => {
      logger.error('Forced shutdown after timeout.');
      process.exit(1);
    }, 10000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((err) => {
  logger.error('Failed to start server', { error: err?.message, stack: err?.stack });
  process.exit(1);
});
