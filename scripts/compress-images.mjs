import imagemin from 'imagemin';
import mozjpeg from 'imagemin-mozjpeg';
import pngquant from 'imagemin-pngquant';
import path from 'path';

const files = await imagemin(['public/*.{jpg,png}'], {
    destination: 'public/optimized',
    plugins: [
        mozjpeg({ quality: 75 }),
        pngquant({ quality: [0.6, 0.8] })
    ]
});