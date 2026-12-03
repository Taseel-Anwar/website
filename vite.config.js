import { loadEnv, defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import bookAppointment from './api/book.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (!process.env.RESEND_API_KEY && env.RESEND_API_KEY) process.env.RESEND_API_KEY = env.RESEND_API_KEY;
  if (!process.env.RESEND_FROM_EMAIL && env.RESEND_FROM_EMAIL) process.env.RESEND_FROM_EMAIL = env.RESEND_FROM_EMAIL;

  return {
    plugins: [react(), {
      name: 'react-services-route',
      configureServer(server) {
        server.middlewares.use('/api/book', (req, res, next) => {
          if (req.method !== 'POST') {
            res.setHeader('Allow', 'POST');
            res.statusCode = 405;
            res.end(JSON.stringify({ error: 'Use POST to send a booking request.' }));
            return;
          }
          bookAppointment(req, res).catch(next);
        });
        server.middlewares.use((req, res, next) => {
          if (['/services', '/portfolio'].includes(req.url?.split('?')[0])) req.url = '/index.html';
          next();
        });
      }
    }]
  };
});
