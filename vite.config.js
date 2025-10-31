import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    open: true, // Automatically open browser
    port: 5173, // Default Vite port
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // React core libraries
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          
          // UI libraries
          'ui-vendor': [
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-slot',
            'lucide-react',
          ],
          
          // Animation library
          'framer-motion': ['framer-motion'],
          
          // Charts library
          'recharts': ['recharts'],
          
          // i18n libraries
          'i18n-vendor': [
            'i18next',
            'react-i18next',
            'i18next-browser-languagedetector',
          ],
          
          // Utility libraries
          'utils-vendor': [
            'clsx',
            'class-variance-authority',
            'tailwind-merge',
          ],
        },
      },
    },
    // Increase chunk size warning limit to 1000 kB
    chunkSizeWarningLimit: 1000,
    // Enable source maps for better debugging
    sourcemap: false,
    // Optimize dependencies with esbuild (faster than terser)
    minify: 'esbuild',
  },
  // Optimize dependency pre-bundling
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'framer-motion',
      'recharts',
      'i18next',
      'react-i18next',
    ],
  },
})

