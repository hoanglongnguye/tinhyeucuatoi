const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'img');
const files = fs.readdirSync(imgDir).filter(f => {
  const ext = path.extname(f).toLowerCase();
  return ['.jpg', '.jpeg', '.png', '.gif', '.mp4'].includes(ext);
});

const mediaList = files.map(f => {
  const ext = path.extname(f).toLowerCase();
  const isVideo = ext === '.mp4';
  return { file: f, isVideo };
});

const output = JSON.stringify(mediaList, null, 2);
fs.writeFileSync(path.join(__dirname, 'media-list.json'), output);
console.log(`Found ${mediaList.length} media files`);
mediaList.forEach(m => console.log(`  ${m.isVideo ? '🎬' : '🖼️'} ${m.file}`));