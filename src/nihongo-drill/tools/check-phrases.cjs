// Checks public/nihongo-drill/phrases.js against data.js: every book phrase is tagged, the parts rebuild
// each phrase exactly, every link points to a real card or new word, roles and forms are known, and the new
// words have valid topics, types, verb groups and tags. Checks grammar.js has a note for every link and form.
//   node src/nihongo-drill/tools/check-phrases.cjs        (from the repo root; optional arg: the app folder)
const fs = require('fs'), vm = require('vm');
const dir = process.argv[2] || require('path').join(__dirname, '../../../public/nihongo-drill'), ctx = {};
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(dir + '/' + f, 'utf8').replace(/^const /gm, 'var '), ctx);
load('data.js'); load('phrases.js');
const themes = new Set(ctx.NIHONGO_THEMES.flatMap(t => t.topics)), types = new Set(ctx.NIHONGO_TYPES.map(t => t.id));
const ROLES = new Set('n v adj-i adj-na adv p cop pre suf exp slot'.split(' ')), FORMS = new Set('masu masen mashita te-imasu te plain nai potential o-desu o-shimasu'.split(' '));
const parse = (text, f) => { let g = null; const out = {}; text.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
  if (l[0] === '@') { g = l.slice(1); return; } const c = l.split('|'); const sid = g + ':' + c[0].split('·').join('');
  if (out[sid]) err('duplicate ' + f + ' ' + sid); out[sid] = {sid, ja: c[0], en: c[1], topic: c[2], kind: c[3], vg: c[4], type: c[5]}; }); return out; };
let errs = 0; const err = m => { errs++; console.log('ERROR', m); };
const deck = parse(ctx.NIHONGO_TEXT, 'data'), neu = parse(ctx.NIHONGO_NEW_WORDS, 'new');
const newByJa = {}; Object.values(neu).forEach(w => { newByJa[w.ja] = w;
  if (deck[w.sid]) err('new word already in deck ' + w.sid);
  if (!themes.has(w.topic)) err('bad topic ' + w.sid); if (!types.has(w.type)) err('bad type ' + w.sid);
  if ((w.type === 'verb') !== !!w.vg) err('verb group mismatch ' + w.sid); });
const notes = new Set(), used = new Set(); let phr = null, parts = []; const done = new Set();
const finish = () => { if (!phr) return; const p = deck[phr];
  if (!p) return err('no such card ' + phr); if (p.kind !== 'p') err('not a phrase ' + phr);
  const strip = s => s.replace(/[\s·（）()]/g, ''), joined = parts.map(x => x.text).join('');
  if (strip(joined) !== strip(p.ja)) err(`parts "${joined}" != "${p.ja}"`); done.add(phr); };
ctx.NIHONGO_PHRASE_PARTS.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
  if (l[0] === '@') { finish(); phr = l.slice(1); parts = []; return; }
  const [text, gloss, role, link, form] = l.split('|').map(s => s.trim());
  parts.push({text}); if (!gloss) err('no gloss ' + l); if (!ROLES.has(role)) err('bad role ' + l);
  if (form && !FORMS.has(form)) err('bad form ' + l); if ((role === 'v') && !form && link !== 'kudasai') err('verb with no form ' + l);
  if (role === 'slot') { if (link) err('slot with link ' + l); return; }
  if (!link) return err('no link ' + l);
  if (link[0] === '+') { if (!newByJa[link.slice(1)] && !Object.values(neu).some(w => w.ja.split(' / ').includes(link.slice(1)))) err('unknown new word ' + l); used.add(link.slice(1)); }
  else if (link.includes(':')) { if (!deck[link]) err('unknown card ' + l); } else notes.add(link); });
finish();
Object.values(deck).filter(p => p.kind === 'p' && !done.has(p.sid)).forEach(p => err('phrase not tagged ' + p.sid));
const TAGS = new Set(['phrase', 'added', 'sapporo']);
Object.values(neu).forEach(w => { const raw = (ctx.NIHONGO_NEW_WORDS.split('\n').find(l => l.startsWith(w.ja + '|')) || '').split('|')[6] || '';
  const tags = raw.split(',').filter(Boolean); if (!tags.length || tags.some(t => !TAGS.has(t))) err('bad tags ' + w.ja);
  if (tags.includes('phrase') && !w.ja.split(' / ').some(j => used.has(j.split('·').join('')))) err('phrase word not used in a phrase ' + w.ja);
  if (tags.includes('phrase') === tags.includes('added')) err('needs exactly one of phrase / added ' + w.ja); });
console.log(`phrases tagged: ${done.size}, new words: ${Object.keys(neu).length}, grammar notes needed (${notes.size}): ${[...notes].sort().join(', ')}`);
// grammar.js: every linked note and every form used has a note, and "see" links point at real notes
load('grammar.js');
const G = ctx.NIHONGO_GRAMMAR, F = ctx.NIHONGO_FORMS;
notes.forEach(id => { if (!G[id]) err('no grammar note for ' + id); });
FORMS.forEach(id => { if (!F[id]) err('no form note for ' + id); });
Object.entries({...G, ...Object.fromEntries(Object.entries(F).map(([k, v]) => ['form:' + k, v]))}).forEach(([id, n]) => {
  if (!n.title || !n.body) err('note missing title or body: ' + id);
  (n.see || []).forEach(x => { if (!(x.startsWith('form:') ? F[x.slice(5)] : G[x])) err(`note ${id} sees unknown ${x}`); });
});
console.log(`grammar notes: ${Object.keys(G).length}, form notes: ${Object.keys(F).length}`);
console.log(errs ? errs + ' error(s)' : 'OK');
