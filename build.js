// node build.js  ->  dist/index.html (single file)
const fs = require('fs');
const read = f => fs.readFileSync('src/' + f, 'utf8');
let html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${read('style.css')}</style>`)
  .replace(/<script src="(.+?)"><\/script>/g, (_, f) => `<script>\n${read(f)}</script>`);
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
console.log('Built dist/index.html');
