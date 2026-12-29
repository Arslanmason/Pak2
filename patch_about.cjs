const fs = require('fs');

let content = fs.readFileSync('src/components/About.tsx', 'utf8');
content = "import BlurImage from './BlurImage';\n" + content;
content = content.replace(
  /<img loading="lazy"\s*src="([^"]+)"\s*alt="([^"]+)"\s*className="([^"]+)"\s*\/>/,
  '<BlurImage src="$1" alt="$2" className="$3" />'
);

fs.writeFileSync('src/components/About.tsx', content);
