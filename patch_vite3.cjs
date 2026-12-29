const fs = require('fs');
let content = fs.readFileSync('vite.config.ts', 'utf8');
content = content.replace("ui: ['lucide-react']", "ui: ['lucide-react'],\n            ai: ['@google/genai'],\n            auth: ['@react-oauth/google']");
fs.writeFileSync('vite.config.ts', content);
