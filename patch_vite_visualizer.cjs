const fs = require('fs');
let content = fs.readFileSync('vite.config.ts', 'utf8');

content = content.replace(
  "import {defineConfig, loadEnv} from 'vite';",
  "import {defineConfig, loadEnv} from 'vite';\nimport { visualizer } from 'rollup-plugin-visualizer';"
);

content = content.replace(
  "plugins: [react(), tailwindcss()],",
  "plugins: [react(), tailwindcss(), visualizer({ filename: 'bundle-stats.html', gzipSize: true, template: 'treemap' }) as any],"
);

fs.writeFileSync('vite.config.ts', content);
