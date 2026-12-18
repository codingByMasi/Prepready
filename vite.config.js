// Build setup: React, wide browser target, tests, and a dev server that renders real pages and data files like the build does.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fillTemplate } from './scripts/fillTemplate.js';

// In "npm run dev", each address is rendered on the fly with the same code as the build.
const devPages = {
  name: 'dev-pages',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = (req.url || '/').split('?')[0];
      // The data files the build writes (question bank, search index), made on the fly.
      if (req.method === 'GET' && url.startsWith('/data/') && url.endsWith('.json')) {
        try {
          const mod = await server.ssrLoadModule('/src/entryServer.jsx');
          const file = [...mod.questionFiles(), ...mod.searchFiles()].find((f) => f.path === url);
          if (!file) return next();
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          return res.end(file.json);
        } catch (err) {
          return next(err);
        }
      }
      if (req.method !== 'GET' || /\.\w+$/.test(url) || url.startsWith('/@') || url.startsWith('/src/') || url.startsWith('/node_modules/')) return next();
      try {
        const mod = await server.ssrLoadModule('/src/entryServer.jsx');
        const path = url.endsWith('/') ? url : `${url}/`;
        const route = mod.allRoutes().find((r) => mod.pathFor(r) === path) || { kind: 'notFound' };
        const template = await server.transformIndexHtml(url, (await import('node:fs')).readFileSync('index.html', 'utf8'));
        res.statusCode = route.kind === 'notFound' ? 404 : 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fillTemplate(template, mod.renderPage(route)));
      } catch (err) {
        server.ssrFixStacktrace(err);
        next(err);
      }
    });
  },
};

export default defineConfig({
  plugins: [react(), devPages],
  build: {
    target: ['es2020', 'chrome80', 'edge88', 'firefox78', 'safari13.1'],
    cssTarget: ['chrome80', 'safari13.1', 'firefox78'],
    // The English and Hindi words go in their own files, so a code change does not make phones download all the text again.
    rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'words-en', test: /i18n[\\/]en\.js/ }, { name: 'words-hi', test: /i18n[\\/]hi\.js/ }] } } },
  },
  test: { environment: 'node', include: ['src/**/*.test.js', 'scripts/**/*.test.js'] },
});
