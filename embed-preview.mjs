// Keep site/index.html usable even when a viewer can read only one file.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const file = name => new URL('./site/' + name, import.meta.url);
const read = name => readFileSync(file(name), 'utf8');
const css = ['portfolio-v1.css','portfolio-navigation.css','personal.css']
  .map(read).join('\n').replace(/\r\n?/g, '\n');
if (/<\/style/i.test(css)) throw Error('Invalid inline CSS');
const digest = createHash('sha256').update(css).digest('base64');
const photo = readFileSync(file('piter-garcia.jpg')).toString('base64');
const html = read('index.html')
  .replace(/<style id="portfolio-css">[\s\S]*?<\/style>/, () => '<style id="portfolio-css">' + css + '</style>')
  .replace(/<img src="data:image\/jpeg;base64,[^"]*"/, '<img src="data:image/jpeg;base64,' + photo + '"');
const headers = read('_headers').replace(/style-src 'self'(?: 'sha256-[^']*')?;/, "style-src 'self' 'sha256-" + digest + "';");
if (!html.includes(css) || !html.includes(photo) || !headers.includes(digest)) throw Error('Missing embed target');
for (const [name, output] of [['index.html',html],['_headers',headers]]) {
  if (read(name) === output) continue;
  if (process.argv.includes('--check')) throw Error('Run node embed-preview.mjs to refresh ' + name);
  writeFileSync(file(name), output);
}
