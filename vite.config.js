import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html',
        services: './services.html',
        portfolio: './portfolio.html',
        process: './process.html',
        blog: './blog.html',
        contact: './contact.html',
        admin: './admin.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
