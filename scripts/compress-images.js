const imagemin = require('imagemin');
const mozjpeg = require('imagemin-mozjpeg').default;
const pngquant = require('imagemin-pngquant').default;
const path = require('path');

(async () => {
  const files = await imagemin(['public/*.{jpg,png}'], {
    destination: 'public/optimized',
    plugins: [
      mozjpeg({ quality: 75 }),
      pngquant({ quality: [0.6, 0.8] })
    ]
  });
})(); 