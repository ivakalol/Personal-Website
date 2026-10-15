import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { productionAssets } from './scripts/production-assets';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), productionAssets()],
  define: {
    __HAS_RESUME_PDF__: JSON.stringify(
      existsSync(fileURLToPath(new URL('./public/resume.pdf', import.meta.url))),
    ),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const path = id.replaceAll('\\', '/');
          // Vite also uses this helper in the entry: never pull it into the lazy scene.
          if (path.includes('vite/preload-helper')) return 'preload-helper';
          // Explicitly keep React out of the deferred graphics dependency graph.
          if (
            /node_modules\/(react|react-dom|scheduler|react-reconciler|use-sync-external-store)\//.test(
              path,
            )
          )
            return 'react';
          if (/node_modules\/(three|@react-three|three-stdlib)/.test(path)) return 'three';
        },
      },
    },
    chunkSizeWarningLimit: 1100,
  },
});
