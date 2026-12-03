'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { buildSync } = require('esbuild');
const root = path.resolve(__dirname, '..');
const dest = path.join(root, '.site');
fs.mkdirSync(dest, { recursive: true });
for (const file of ['index.html', 'style.css'])
  fs.copyFileSync(path.join(root, 'web', file), path.join(dest, file));
fs.copyFileSync(path.join(root, 'NOTICE.md'), path.join(dest, 'NOTICE.txt'));
buildSync({
  entryPoints: [path.join(root, 'web/reader.cjs')],
  bundle: true,
  platform: 'browser',
  target: 'es2020',
  minify: true,
  legalComments: 'eof',
  outfile: path.join(dest, 'reader.js'),
});
const atlas = path.join(dest, 'atlas');
fs.mkdirSync(atlas, { recursive: true });
fs.copyFileSync(path.join(root, 'web/atlas.html'), path.join(atlas, 'index.html'));
fs.copyFileSync(path.join(root, 'web/atlas.css'), path.join(atlas, 'atlas.css'));
buildSync({entryPoints:[path.join(root,'web/atlas.cjs')],bundle:true,platform:'browser',target:'es2020',minify:true,legalComments:'eof',outfile:path.join(atlas,'atlas.js')});
const manifest = require('../package.json');
const notices = [fs.readFileSync(path.join(root, 'LICENSE'), 'utf8')];
for (const dependency of Object.keys(manifest.dependencies)) {
  const dir = path.join(root, 'node_modules', dependency);
  const file = fs.readdirSync(dir).find((f) => /^licen[sc]e(?:\.|$)/i.test(f));
  if (file) notices.push(dependency + '\n' + fs.readFileSync(path.join(dir, file), 'utf8'));
  else if (dependency === 'astronomy-engine') {
    const header = fs
      .readFileSync(path.join(dir, 'astronomy.js'), 'utf8')
      .match(/\/\*[\s\S]*?\*\//)?.[0];
    if (!header?.includes('MIT License'))
      throw new Error('Astronomy Engine license header missing');
    notices.push(header);
  } else throw new Error('Missing license file: ' + dependency);
}
const upstream = path.join(root, 'vendor/iztro/LICENSE');
if (fs.existsSync(upstream)) notices.push('iztro\n' + fs.readFileSync(upstream, 'utf8'));
fs.writeFileSync(path.join(dest, 'LICENSES.txt'), notices.join('\n\n'));
