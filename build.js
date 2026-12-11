// photos 폴더에 있는 사진 목록을 자동으로 photos.js에 적어주는 스크립트.
// Cloudflare Pages가 배포할 때마다 알아서 실행하므로 직접 건드릴 필요 없음.
const fs = require('fs');
const files = (fs.existsSync('photos') ? fs.readdirSync('photos') : [])
  .filter(f => /\.(jpe?g|png|webp|avif)$/i.test(f))
  .sort((a, b) => fs.statSync('photos/' + a).mtimeMs - fs.statSync('photos/' + b).mtimeMs || a.localeCompare(b));
fs.writeFileSync('photos.js', 'window.PHOTOS = ' + JSON.stringify(files) + ';\n');
console.log(files.length + ' photos');
