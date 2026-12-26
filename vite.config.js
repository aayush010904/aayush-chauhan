import 'dotenv/config';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import contactHandler from './api/contact.js';

function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', () => {
          if (raw) {
            try {
              req.body = JSON.parse(raw);
            } catch {
              req.body = {};
            }
          } else {
            req.body = {};
          }

          const compatRes = {
            setHeader: (k, v) => res.setHeader(k, v),
            status(code) {
              res.statusCode = code;
              return this;
            },
            json(payload) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            },
            end(body) {
              res.end(body);
            },
          };

          Promise.resolve(contactHandler(req, compatRes)).catch((err) => {
            console.error('Local /api/contact error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Could not send message right now.' }));
          });
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
