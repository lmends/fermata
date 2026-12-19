// Verificações pós-build em dist/: sem preço, links do WhatsApp, caminhos com base.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const htmls = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && htmls.push(p);
  }
})(dist);

let erros = 0;
const falha = (m) => { console.error('FALHA:', m); erros++; };

for (const f of htmls) {
  const html = readFileSync(f, 'utf8');
  const visivel = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  if (/R\$|\d\s*reais/i.test(visivel)) falha(`${f}: contém preço/valor em reais`);
  const wa = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map((m) => m[1]);
  const minimo = f.endsWith('dist\\index.html') || f === 'dist/index.html' ? 12 : 2;
  if (wa.length < minimo) falha(`${f}: esperados ≥${minimo} links do WhatsApp, achei ${wa.length}`);
  for (const u of wa) {
    if (!u.startsWith('https://wa.me/5532984015105?text=')) falha(`${f}: link inesperado ${u}`);
  }
  if (!/<html lang="pt-BR"/.test(html)) falha(`${f}: sem lang pt-BR`);
  const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
  if (base) {
    const quebrados = [...html.matchAll(/(?:src|href)="(\/[^"/][^"]*)"/g)].map((m) => m[1]).filter((u) => !u.startsWith(base + '/'));
    if (quebrados.length) falha(`${f}: caminhos fora do base ${base}: ${quebrados.slice(0, 5).join(', ')}`);
  }
  console.log(`${f}: ${wa.length} links WhatsApp, ${(html.length / 1024).toFixed(1)} KB`);
}
// llms.txt e versões em Markdown: existem, sem preço nem pendências, com links dentro do site
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
for (const nome of ['llms.txt', 'cardapio.md', 'massa.md']) {
  let t = '';
  try { t = readFileSync(join(dist, nome), 'utf8'); } catch { falha(`${nome} não foi gerado`); continue; }
  if (!t.startsWith('# ')) falha(`${nome}: deve começar com um título H1`);
  if (/R\$|\d\s*reais|\[CONFIRMAR\]|\[DOMINIO\]/i.test(t)) falha(`${nome}: preço ou pendência`);
  if (nome === 'llms.txt') {
    if (!/^> /m.test(t)) falha('llms.txt: falta o resumo em blockquote');
    for (const m of t.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
      const url = new URL(m[1]);
      if (url.host !== 'wa.me' && url.host !== 'www.instagram.com' && !url.pathname.startsWith(base + '/') && url.pathname !== base) falha(`llms.txt: link fora do base: ${m[1]}`);
    }
  }
}
if (erros) process.exit(1);
console.log('check-build OK');
