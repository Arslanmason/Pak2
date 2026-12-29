const fs = require('fs');

let content = fs.readFileSync('vite.config.ts', 'utf8');

const buildConfig = `
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
            animations: ['framer-motion'],
            map: ['leaflet', 'react-leaflet'],
            ui: ['lucide-react']
          }
        }
      }
    },
`;

content = content.replace('server: {', buildConfig + '    server: {');

fs.writeFileSync('vite.config.ts', content);
