// Expands every template in public/nihongo-drill/phrases.js (NIHONGO_SLOTS) into its filled phrases, with
// their English, so they can be read through and checked. Also checks the fillers exist, none is listed twice,
// and every added word fills something. Words not from the book are shown with their tags in {braces}.
//   node src/nihongo-drill/tools/expand-slots.cjs         (from the repo root; optional arg: the app folder)
const fs = require('fs'), vm = require('vm');
const dir = process.argv[2] || require('path').join(__dirname, '../../../public/nihongo-drill'), ctx = {}; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(dir + '/' + f, 'utf8').replace(/^const /gm, 'var '), ctx);
load('data.js'); load('phrases.js');
let errs = 0; const err = m => { errs++; console.log('ERROR', m); };
const deck = {}; let g = null;
ctx.NIHONGO_TEXT.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
  if (l[0] === '@') { g = l.slice(1); return; } const c = l.split('|');
  deck[g + ':' + c[0].split('·').join('')] = {ja: c[0].split('·').join(''), en: c[1], topic: c[2], kind: c[3]}; });
const fromBook = new Set(Object.keys(deck)); g = null;
ctx.NIHONGO_NEW_WORDS.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
  if (l[0] === '@') { g = l.slice(1); return; } const c = l.split('|');
  deck[g + ':' + c[0].split('·').join('')] = {ja: c[0].split('·').join(''), en: c[1], topic: c[2], kind: c[3], tags: c[6]}; });
const usedNew = new Set();
const parts = {}; let p = null;
ctx.NIHONGO_PHRASE_PARTS.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
  if (l[0] === '@') { p = l.slice(1); parts[p] = []; return; } parts[p].push(l.split('|').map(s => s.trim())); });
const head = s => s.split(' / ')[0].split('/')[0].split('、')[0];    // first variant only
const cap = s => s[0].toUpperCase() + s.slice(1);
let total = 0;
for (const [tid, t] of Object.entries(ctx.NIHONGO_SLOTS)) {
  if (!deck[tid]) { err('no template card ' + tid); continue; }
  if (!parts[tid] || !parts[tid].some(x => x[2] === 'slot')) err('template has no slot part ' + tid);
  const seen = new Set(); console.log(`\n${tid}  (${deck[tid].en})`);
  t.groups.forEach(gr => {
    const ids = [...(gr.words || []), ...Object.keys(deck).filter(id => (gr.topics || []).includes(deck[id].topic) && deck[id].kind === 'w')]
      .filter(id => !(gr.not || []).includes(id));
    ids.forEach(id => {
      const w = deck[id]; if (!w) return err('unknown filler ' + id + ' in ' + tid);
      if (seen.has(id)) return err('filler twice ' + id + ' in ' + tid); seen.add(id);
      const after = gr.after ? gr.after.split('|')[0].trim() : '';
      if (!fromBook.has(id)) usedNew.add(id);
      const ja = gr.whole ? head(w.ja) : deck[tid].ja.replace('～', head(w.ja) + after);   // the book's spacing
      const tag = fromBook.has(id) ? '' : '  {' + w.tags + '}';
      const en = cap((gr.en || t.en).replace('{x}', (t.say || {})[id] || w.en));
      const ov = Object.entries(gr.parts || {}).map(([k, [gl]]) => `  [${k} = ${gl}]`).join('');
      console.log(`  ${ja}  =  ${en}${ov}${tag}`); total++;
    });
  });
  Object.keys(t.say || {}).forEach(id => { if (!seen.has(id)) err('say for a word not filled ' + id + ' in ' + tid); });
}
Object.keys(deck).filter(id => !fromBook.has(id) && deck[id].tags.includes('added') && !usedNew.has(id)).forEach(id => err('added word fills nothing ' + id));
console.log(`\n${total} filled phrases from ${Object.keys(ctx.NIHONGO_SLOTS).length} templates. ${errs ? errs + ' error(s)' : 'OK'}`);
