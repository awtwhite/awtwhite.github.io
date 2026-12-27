/*
 * nihongo-drill: review marks Claude has acted on. Loaded by review.html and index.html (Feedback).
 *
 * Your marks and notes are saved in your browser (localStorage 'nihongo-drill:review'). When Claude makes the
 * change a note or a ✗ asks for, it records the item here instead of deleting your note:
 *
 *   'item id': {at: 'ISO time', what: 'what was done'}
 *
 * A mark or note counts as done if it was last changed at or before `at`. The review page greys it out and
 * Copy notes leaves it out. Change the note or the mark again and it's open again. Decisions are also kept in
 * src/nihongo-drill/REVIEW.md (Decided).
 */
const NIHONGO_DONE = {
  'q:verb-endings':  {at: '2026-12-26T06:00:00Z', what: 'Kept: verb endings stay attached'},
  'q:raw-meats':     {at: '2026-12-26T06:00:00Z', what: 'Raw meats out of the restaurant templates, moved to topic "groceries"'},
  'q:shops':         {at: '2026-12-26T06:00:00Z', what: 'Added コンビニ and スーパー'},
  'q:kudasai-count': {at: '2026-12-26T06:00:00Z', what: '～ください now goes up to とお'},
  'q:jin':           {at: '2026-12-26T06:00:00Z', what: '～じん filled with eight added countries'},
};
// The done record for an item, if its ✗ or note is done (a ✓ alone has nothing to do)
const doneOf = (id, m) => { const d = NIHONGO_DONE[id]; return d && m && (m.mark === 'bad' || m.note) && (m.t || '') <= d.at ? d : null; };
