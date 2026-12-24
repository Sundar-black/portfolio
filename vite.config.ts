import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('gsap') || id.includes('lenis')) return 'motion';
          if (id.includes('/three/') || id.includes('\\three\\')) return 'three-core';
          if (
            id.includes('@react-three') ||
            id.includes('postprocessing') ||
            id.includes('troika')
          ) {
            return 'r3f-ecosystem';
          }
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('\\react\\')) {
            return 'react-vendor';
          }
        },
      },
    },
  },
});
