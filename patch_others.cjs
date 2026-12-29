const fs = require('fs');

function patchFile(filepath) {
  let content = fs.readFileSync(filepath, 'utf8');
  if (content.includes('BlurImage')) return;
  content = "import BlurImage from '../components/BlurImage';\n" + content;
  content = content.replace(
    /<img(?:\s+loading="lazy")?\s*src="([^"]+)"\s*alt="([^"]+)"\s*className="([^"]+)"\s*\/>/g,
    '<BlurImage src="$1" alt="$2" className="$3" />'
  );
  fs.writeFileSync(filepath, content);
}

patchFile('src/components/CTA.tsx');
patchFile('src/components/LeadershipSection.tsx');

let projectsContent = fs.readFileSync('src/pages/ProjectsPage.tsx', 'utf8');
projectsContent = "import BlurImage from '../components/BlurImage';\n" + projectsContent;
projectsContent = projectsContent.replace(
    /<img\s+src="([^"]+)"\s*alt="([^"]+)"\s*className="([^"]+)"\s*\/>/g,
    '<BlurImage src="$1" alt="$2" className="$3" />'
);
projectsContent = projectsContent.replace(
    /<img\s+loading="lazy"\s*src="([^"]+)"\s*alt="([^"]+)"\s*className="([^"]+)"\s*\/>/g,
    '<BlurImage src="$1" alt="$2" className="$3" />'
);
fs.writeFileSync('src/pages/ProjectsPage.tsx', projectsContent);

