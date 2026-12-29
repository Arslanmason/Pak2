import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const dir = 'public/images';
const files = fs.readdirSync(dir);

async function processImages() {
  for (const file of files) {
    if (file.match(/\.(jpg|jpeg|png)$/i)) {
      const name = path.parse(file).name;
      const inputPath = path.join(dir, file);
      const outputPath = path.join(dir, `${name}.webp`);
      
      console.log(`Converting ${file}...`);
      await sharp(inputPath)
        .webp({ quality: 80, effort: 6 })
        .toFile(outputPath);
        
      // Delete original to force the update everywhere (and save space)
      fs.unlinkSync(inputPath);
    }
  }
  console.log("All done!");
}

processImages().catch(console.error);
