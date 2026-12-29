const fs = require('fs');
let content = fs.readFileSync('src/components/SEOStructuredData.tsx', 'utf8');

content = content.replace(
  /url\?: string;\n\}/,
  `url?: string;\n  imageUrl?: string;\n}`
);

content = content.replace(
  /url = 'https:\/\/pakengineering\.com\.ng\/',/g,
  `url = 'https://pakengineering.com.ng/',\n  imageUrl,`
);

content = content.replace(
  /serviceUrl: url,/,
  `serviceUrl: url,\n    imageUrl,`
);

fs.writeFileSync('src/components/SEOStructuredData.tsx', content);
