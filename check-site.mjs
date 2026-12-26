// No dependencies. Check only the owner's public project endpoints; no login needed.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const source = readFileSync(new URL('./site/index.html', import.meta.url),'utf8');
const links = Array.from(source.matchAll(/href="([^"]+)"/g), m => m[1]);
const profile = JSON.parse(source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(profile.mainEntity['@type'], 'Person');
for (const url of profile.mainEntity.sameAs) assert(links.includes(url), 'Missing public identity link: '+url);
assert(!source.includes('/profile/Piter-Zacari-Garcia-Bautista'), 'Retired ResearchGate URL');
for (const link of links.filter(h => h.startsWith('#'))) assert(source.includes('id="'+link.slice(1)+'"'), link);
const releases = new Set(links.filter(h => h.startsWith('https://pzg8794.github.io/')));
const dataURL = 'https://pzg8794.github.io/quantum-research-exhibit/data/poster-evidence.json';
assert(releases.has(dataURL));
const cache = new Map();
async function get(url) {
  if (!cache.has(url)) cache.set(url, fetch(url, {signal: AbortSignal.timeout(18000)}).then(async response => {
    assert(response.ok, response.status+' '+url);
    return response.text();
  }));
  return cache.get(url);
}
const queue = [...releases];
async function checkLinks() {
  while (queue.length) {
    const [base, id] = queue.shift().split('#');
    const page = await get(base);
    if (id) assert(page.includes('id="'+id+'"'), base+'#'+id);
    if (base !== dataURL) assert(/<title>[^<]+<\/title>/i.test(page), base);
  }
}
await Promise.all(Array.from({length:4}, checkLinks));
const {access} = JSON.parse(await get(dataURL));
assert.equal(access.length,4);
for (const {destination,offered,awarded} of access) {
  assert.equal(awarded.steady+awarded.bursty,128);
  assert.equal(offered.steady+offered.bursty,250);
  assert(source.includes('scope="row">'+destination+'</th><td>'+awarded.steady+' / '+offered.steady+'</td><td>'+awarded.bursty+' / '+offered.bursty+'</td>'));
}
for (const kind of ['steady','bursty']) {
  const total = field => access.reduce((sum, row)=>sum+row[field][kind],0);
  const n=total('awarded'), d=total('offered');
  assert(source.includes(n+' of '+d));
  assert(source.includes('max="'+d+'" value="'+n+'">'+(100*n/d).toFixed(1)+'%'));
}
console.log('Verified '+releases.size+' project links, section anchors and all four destination counts.');
