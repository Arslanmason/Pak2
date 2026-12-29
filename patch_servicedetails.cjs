const fs = require('fs');
let content = fs.readFileSync('src/pages/ServiceDetailsPage.tsx', 'utf8');

content = content.replace(
  /<SEOStructuredData serviceName=\{service.title\} serviceDescription=\{service.description\} \/>/g,
  `<SEOStructuredData 
        serviceName={service.title} 
        serviceDescription={service.description} 
        url={\`https://pakengineering.com.ng/services/\${service.id}\`}
        imageUrl={\`https://pakengineering.com.ng\${service.image}\`}
      />`
);

fs.writeFileSync('src/pages/ServiceDetailsPage.tsx', content);
