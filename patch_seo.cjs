const fs = require('fs');
let content = fs.readFileSync('src/components/SEOStructuredData.tsx', 'utf8');

content = "import { generateMarineServiceSchema } from '../utils/schemaMarkup';\n" + content;

content = content.replace(
  /const serviceSchema = serviceName \? \{[\s\S]*?\} : null;/m,
  `const serviceSchema = serviceName ? generateMarineServiceSchema({
    serviceName,
    serviceDescription: serviceDescription || \`Professional \${serviceName} provided by PAK Engineering Ltd at Naval Dockyard, Victoria Island, Lagos, Nigeria.\`,
    serviceUrl: url,
  }) : null;`
);

fs.writeFileSync('src/components/SEOStructuredData.tsx', content);
