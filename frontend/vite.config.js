import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STORE_STUB_PATH = path.resolve(__dirname, 'src/data/storeStubEmpty.js');

const COPYRIGHTED_CATALOG_RE = /(?:^|[\\/])src[\\/]data[\\/](?:worldHits|polishHitsClassic|polishHitsModern)\.js$/;
const COPYRIGHTED_ARRANGEMENT_RE =
  /(?:^|[\\/])src[\\/]data[\\/]arrangements[\\/](?:world|polishClassic|polishModern)[\\/][^\\/]+\.js$/;

/**
 * Strips third-party copyrighted song catalogs and arrangement packs out of the
 * App Store / Google Play binary completely at build time when `VITE_STORE_BUILD=true`
 * or `vite build --mode store`. Default web / GitHub Pages builds remain untouched.
 */
function storeCopyrightStripPlugin() {
  return {
    name: 'klawisz-store-copyright-strip',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!importer || !source) return null;
      const cleanSource = source.split('?')[0];
      const resolved = cleanSource.startsWith('.')
        ? path.resolve(path.dirname(importer), cleanSource)
        : cleanSource;
      const normalized = resolved.replace(/\\/g, '/');
      if (COPYRIGHTED_CATALOG_RE.test(normalized) || COPYRIGHTED_ARRANGEMENT_RE.test(normalized)) {
        return STORE_STUB_PATH;
      }
      return null;
    },
  };
}

export default defineConfig(({ mode }) => {
  const isStoreBuild = mode === 'store' || process.env.VITE_STORE_BUILD === 'true';

  return {
    base: './',
    plugins: [...(isStoreBuild ? [storeCopyrightStripPlugin()] : []), react()],
    define: isStoreBuild
      ? {
          'import.meta.env.VITE_STORE_BUILD': JSON.stringify('true'),
        }
      : undefined,
    resolve: isStoreBuild
      ? {
          alias: [
            {
              find: /^(?:\.\/)?(?:worldHits|polishHitsClassic|polishHitsModern)\.js$/,
              replacement: STORE_STUB_PATH,
            },
            {
              find: /^(?:\.\/)?(?:world|polishClassic|polishModern)\/[^/]+\.js$/,
              replacement: STORE_STUB_PATH,
            },
          ],
        }
      : undefined,
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8765',
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
