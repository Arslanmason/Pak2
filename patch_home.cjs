const fs = require('fs');
let content = fs.readFileSync('src/pages/Home.tsx', 'utf8');

content = content.replace("import About from '../components/About';", "import React, { Suspense } from 'react';\nimport About from '../components/About';");

const lazyComps = [
  'LeadershipSection', 'Services', 'VesselsWeServe', 'ConsultancyAndAcquisition',
  'VesselServiceFinder', 'CorporateTrustSection', 'WhyChooseUs', 'CTA'
];

lazyComps.forEach(comp => {
  content = content.replace(
    new RegExp(`import ${comp} from '\\.\\./components/${comp}';`),
    `const ${comp} = React.lazy(() => import('../components/${comp}'));`
  );
});

content = content.replace("<LeadershipSection />", "<Suspense fallback={null}>\n        <LeadershipSection />");
content = content.replace("<CTA />", "<CTA />\n      </Suspense>");

fs.writeFileSync('src/pages/Home.tsx', content);
