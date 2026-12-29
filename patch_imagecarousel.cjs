const fs = require('fs');
let content = fs.readFileSync('src/components/ImageCarousel.tsx', 'utf8');

content = "import BlurImage from './BlurImage';\n" + content;

content = content.replace(
  /<img[\s\S]*?onLoad=\{[\s\S]*?\}\s*referrerPolicy="no-referrer"\s*\/>/g,
  (match) => {
    return `<BlurImage
              src={img}
              alt={\`\${altText} - image \${index + 1}\`}
              className="transform group-hover:scale-110"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              referrerPolicy="no-referrer"
            />`;
  }
);
// Also remove the Skeleton loader since BlurImage handles it
content = content.replace(/\{\/\* Skeleton Loader \*\/\}(.|\n)*?\{\/\* Navigation Controls \*\/\}/gm, (match) => {
  return match; // Actually, let's just do it manually with regex.
});

fs.writeFileSync('src/components/ImageCarousel.tsx', content);
