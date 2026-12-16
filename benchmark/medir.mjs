// Measures tokens / Mide tokens: ES normal, ES claro, EN normal, EN plain.
// Tokenizers: OpenAI public o200k_base, cl100k_base. Usage: node medir.mjs textos
import fs from 'node:fs'; import path from 'node:path';
import * as o200k from 'gpt-tokenizer/encoding/o200k_base';
import * as cl100k from 'gpt-tokenizer/encoding/cl100k_base';
const dir = process.argv[2] || 'textos';
const V = [['original','ES normal'],['claro','ES claro'],['en-original','EN normal'],['en-claro','EN plain']];
const ids = [...new Set(fs.readdirSync(dir).map(f => f.split('_')[0]))].sort();
const read = (id,v) => { const f = path.join(dir, `${id}_${v}.md`); return fs.existsSync(f) ? fs.readFileSync(f,'utf8').trim() : null; };
for (const [name, enc] of [['o200k_base', o200k], ['cl100k_base', cl100k]]) {
  const tot = V.map(()=>0); let complete = 0;
  console.log(`\n### ${name}\n| Text | ${V.map(v=>v[1]).join(' | ')} |\n|---|${V.map(()=> '---').join('|')}|`);
  for (const id of ids) {
    const n = V.map(([v]) => { const t = read(id,v); return t==null ? null : enc.encode(t).length; });
    if (n.every(x=>x!=null)) { complete++; n.forEach((x,i)=>tot[i]+=x); }
    console.log(`| ${id} | ${n.map(x=>x??'—').join(' | ')} |`);
  }
  console.log(`| **Total** | ${tot.map(x=>`**${x}**`).join(' | ')} |`);
  const p = (a,b)=>`${((b/a-1)*100).toFixed(0)}%`;
  console.log(`\nES normal vs EN normal: ${p(tot[2],tot[0])} more tokens in Spanish`);
  console.log(`ES claro vs ES normal: ${p(tot[0],tot[1])}`);
  console.log(`ES claro vs EN normal: ${p(tot[2],tot[1])}`);
  console.log(`ES claro vs EN plain: ${p(tot[3],tot[1])}`);
}
