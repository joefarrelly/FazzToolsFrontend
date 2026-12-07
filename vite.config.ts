import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

/**
 * Kept as REACT_APP_ so the existing build args in apps-config and the server's .env
 * work unchanged. Production builds fail if any is missing rather than shipping a
 * bundle with `undefined` baked into the OAuth URLs.
 */
const ENV_PREFIX = 'REACT_APP_';
const REQUIRED_IN_PRODUCTION = [
  'REACT_APP_API_URL',
  'REACT_APP_REDIRECT_URL',
  'REACT_APP_BLIZZ_CLIENT_ID',
];

export default defineConfig(({ command, mode }) => {
  if (command === 'build' && mode === 'production') {
    const env = loadEnv(mode, process.cwd(), ENV_PREFIX);
    const missing = REQUIRED_IN_PRODUCTION.filter((name) => !env[name]);
    if (missing.length > 0) {
      throw new Error(
        `Missing build env: ${missing.join(', ')}. Set them as Docker build args or in .env.`
      );
    }
  }
  return {
    plugins: [react()],
    envPrefix: ENV_PREFIX,
    resolve: { tsconfigPaths: true },
    server: { port: 3000 },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['src/setupTests.ts'],
    },
  };
});
