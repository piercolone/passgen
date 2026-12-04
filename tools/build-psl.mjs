// Genera psl.js dalla Public Suffix List ufficiale (sezioni ICANN + PRIVATE).
// Uso: node tools/build-psl.mjs public_suffix_list.dat [YYYY-MM-DD]
// Fonte: https://github.com/publicsuffix/list (public_suffix_list.dat)
import {readFileSync, writeFileSync} from 'node:fs';
import {domainToASCII} from 'node:url';

const [src, date = new Date().toISOString().slice(0, 10)] = process.argv.slice(2);
const rules = new Set();
for (let line of readFileSync(src, 'utf8').split('\n')) {
  line = line.trim().split(/\s/)[0];
  if (!line || line.startsWith('//')) continue;
  let pre = '';
  if (line.startsWith('!')) { pre = '!'; line = line.slice(1); }
  if (line.startsWith('*.')) { pre += '*.'; line = line.slice(2); }
  const ascii = domainToASCII(line.toLowerCase());
  if (!ascii) { console.error('regola scartata:', line); continue; }
  rules.add(pre + ascii);
}
const out = `// Public Suffix List (https://publicsuffix.org), MPL 2.0. Versione ${date}, ${rules.size} regole.\n` +
  `// File generato da tools/build-psl.mjs: non modificare a mano.\n` +
  `self.PSL_VERSION=${JSON.stringify(date)};\nself.PSL_RULES=${JSON.stringify([...rules].join('\n'))};\n`;
writeFileSync('psl.js', out);
console.log(`psl.js: ${rules.size} regole, ${out.length} byte`);
