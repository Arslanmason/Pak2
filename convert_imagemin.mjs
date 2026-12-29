import imagemin from 'imagemin';
import imageminWebp from 'imagemin-webp';
import fs from 'fs';

(async () => {
  try {
    const files = await imagemin(['public/images/*.jpg'], {
      destination: 'public/images',
      plugins: [
        imageminWebp({quality: 80})
      ]
    });
    console.log(files);
    console.log('Images optimized');
  } catch (error) {
    console.error(error);
  }
})();
