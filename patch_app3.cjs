const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace("const AIChatbot = React.lazy(() => import('./components/AIChatbot'));", "import AIChatbot from './components/AIChatbot';");
content = content.replace("<Suspense fallback={null}><AIChatbot /></Suspense>", "<AIChatbot />");

fs.writeFileSync('src/App.tsx', content);
