import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  },
  preview: {
    port: 3001
  },
  // 
})

/*


define: {
    global: 'window', // Or globalThis
  },
  optimizeDeps: {
    esbuildOptions: {
      plugins: [
        NodeGlobalsPolyfillPlugin({
          process: true, // Polyfill 'process' if also needed
          buffer: true,  // Polyfill 'Buffer'
        }),
      ],
    },
  },

  */
