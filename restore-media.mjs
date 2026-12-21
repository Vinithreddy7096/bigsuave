import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
const files = readdirSync('media-parts').sort();
for (const first of files.filter(name=>name.endsWith('.mp4.00'))) {
  const name = first.slice(0,-3);
  const parts = files.filter(file=>file.startsWith(name+'.') && !file.endsWith('.sha256'));
  const data = Buffer.concat(parts.map(file=>readFileSync('media-parts/'+file)));
  const hash = createHash('sha256').update(data).digest('hex');
  const expected = readFileSync('media-parts/'+name+'.sha256','utf8').trim();
  if(hash!==expected) throw new Error('Incomplete media for '+name);
  writeFileSync('public/films/'+name,data);
}
