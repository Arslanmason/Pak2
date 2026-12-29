const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace("import AIChatbot from './components/AIChatbot';", "const AIChatbot = React.lazy(() => import('./components/AIChatbot'));");

content = content.replace("<AIChatbot />", "<Suspense fallback={null}><AIChatbot /></Suspense>");

fs.writeFileSync('src/App.tsx', content);
