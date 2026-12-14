import fs from 'fs';
import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createApp, attachErrorHandler } from './src/server/app';
import { config } from './src/server/config';
import { logger } from './src/server/logger';

async function startServer() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isApiOnly = process.env.API_ONLY === 'true';
  const hasFrontend = !isApiOnly && (config.nodeEnv !== 'production' || fs.existsSync(distIndex));

  const app = createApp({ serveFrontend: hasFrontend });

  if (hasFrontend) {
    if (config.nodeEnv !== 'production') {
      // Development: attach Vite middleware to serve the React SPA on port 3000
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } else {
      // Production with built frontend: serve static assets and SPA fallback
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(distIndex);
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
