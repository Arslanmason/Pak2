const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const importsToLazy = [
  'AboutUs', 'ServicesPage', 'ServiceDetailsPage', 'VesselsPage', 'ConsultancyPage', 
  'InspectionPage', 'AcquisitionPage', 'ProjectsPage', 'WhyChooseUsPage', 
  'ContactPage', 'QuoteRequestPage', 'VesselFinderPage', 'InsightsPage', 'AdminLeadsPage'
];

content = content.replace("import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';", "import React, { Suspense } from 'react';\nimport { BrowserRouter as Router, Routes, Route } from 'react-router-dom';");

importsToLazy.forEach(comp => {
  content = content.replace(
    new RegExp(`import ${comp} from '\\./pages/${comp}';`),
    `const ${comp} = React.lazy(() => import('./pages/${comp}'));`
  );
});

content = content.replace(
  '<Routes>', 
  '<Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-mono uppercase tracking-widest text-xs">Loading module...</div>}>\n              <Routes>'
);

content = content.replace(
  '</Routes>',
  '</Routes>\n            </Suspense>'
);

fs.writeFileSync('src/App.tsx', content);
