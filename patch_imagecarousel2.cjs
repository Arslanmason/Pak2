const fs = require('fs');
let content = fs.readFileSync('src/components/ImageCarousel.tsx', 'utf8');

content = content.replace(
  /\{\/\* Skeleton Loader \*\/\}[\s\S]*?\{\/\* Navigation Controls \*\/\}/gm,
  `{/* Image Loading Wrapper */}
            <div className="w-full h-full">
              <BlurImage
                src={img}
                alt={\`\${altText} - image \${index + 1}\`}
                className="transform group-hover:scale-110"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        );
      })}
      {/* Navigation Controls */}`
);

fs.writeFileSync('src/components/ImageCarousel.tsx', content);
