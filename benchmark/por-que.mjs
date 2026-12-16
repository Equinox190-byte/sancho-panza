// Por qué el español gasta más tokens. Uso: cd benchmark && npm i gpt-tokenizer && node por-que.mjs
import fs from 'node:fs'; import * as o from 'gpt-tokenizer/encoding/o200k_base'; import * as c from 'gpt-tokenizer/encoding/cl100k_base';
const sets={python:JSON.parse(fs.readFileSync('datos/py_pairs.json','utf8')).map(p=>[p[1],p[2]]),
 massive:JSON.parse(fs.readFileSync('datos/massive_pairs.json','utf8')).map(p=>[p[1],p[2]])};
const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
for(const [n,P] of Object.entries(sets)){
 const st={};for(const [lang,i] of [['en',0],['es',1]]){const t=P.map(p=>p[i]).join('\n');
  st[lang]={chars:t.length,words:t.split(/\s+/).length,o:o.encode(t).length,c:c.encode(t).length};}
 const esNo=o.encode(strip(P.map(p=>p[1]).join('\n'))).length;
 const r=(a,b)=>(a/b).toFixed(2);
 console.log(n,JSON.stringify(st));
 console.log(` chars/word EN ${r(st.en.chars,st.en.words)} ES ${r(st.es.chars,st.es.words)} | words ES/EN ${r(st.es.words,st.en.words)} | chars ES/EN ${r(st.es.chars,st.en.chars)}`);
 console.log(` chars/token o200k EN ${r(st.en.chars,st.en.o)} ES ${r(st.es.chars,st.es.o)} | cl100k EN ${r(st.en.chars,st.en.c)} ES ${r(st.es.chars,st.es.c)}`);
 console.log(` tokens ES/EN o200k ${r(st.es.o,st.en.o)} cl100k ${r(st.es.c,st.en.c)} | ES sin tildes o200k ${esNo} vs ${st.es.o}`);
}
