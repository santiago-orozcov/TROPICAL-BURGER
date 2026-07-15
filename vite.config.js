import { defineConfig } from 'vite';

export default defineConfig({
  // Raíz del proyecto
  base: '/TROPICAL-BURGER/',
  root: '.',

  // Assets públicos (imágenes, favicon, etc.)
  publicDir: 'public',

  // Build output
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        // Organizar assets en carpetas
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },

  // Dev server
  server: {
    port: 5173,
    open: true,
  },

  // Preview server
  preview: {
    port: 4173,
  },
});
