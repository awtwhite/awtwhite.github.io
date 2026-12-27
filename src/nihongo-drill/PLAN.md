# Nihongo Drill: plan and decisions

**Status: BUILT and merged** (PR #5). 355 cards in 12 groups from Classes 1-8 of the book. **The phrases-first build (section 12) is in progress on branch `nihongo-phrases`, PR #6 (open):** Phrases mode, the coloured gloss, tap to explain, the review page, in-app Feedback, and 33 Daily life phrases (not from the book). Sections 1-8 describe the first app as built; section 9 records the decisions made along the way; section 11 has new ideas, and section 12 is the plan and progress for the phrases-first build. Smaller open items are tracked in `src/kana-drill/ROADMAP.md` under Nihongo Drill.

## 1. Concept

A read-only recall drill for Japanese **words**, built on `drill-core` like Eigo Drill:

- The card shows a Japanese word or phrase. You try to recall the meaning.
- **Reveal** shows the English. Then **Try again** (the card comes back later and counts as a miss) or **Got it** (moves on clean). The timer measures time to Reveal.
- Words are grouped by **class**, **theme** and **word type**. Settings lets you choose what to practise by any of the three.
- A **Study page** lets you browse every word, flip cards and start a round on any section.
- Timer, Weak spots, Try again counts, Review round and Rounds all come from `drill-core`.
- App id `nihongo-drill`, brand "Nihongo Drill", logo 語, **pink** colour theme, listed after Kanji Drill.

Source: *はじめての にほんごくらす 2* (Japanese Classes for Beginners 2), vocabulary list from the Sapporo International Communication Plaza Foundation (SICPF). Scans: `jpn_beginner2_vocabulary_20261126-1049.pdf`, plus page P10 supplied separately.

## 2. What is in the book

- Pages P1-P15 cover Classes 1-8. Nothing comes after Class 8.
- Columns: Japanese (almost all kana), romaji ("Alphabet"), English, Chinese. The app uses the Japanese and English. Romaji is not stored yet (see the roadmap). Chinese is ignored.
- **355 cards** in the app: 262 class words and 93 counter forms.

| Group | Content | Cards |
|---|---|---|
| Class 1 | Wards and directions, jobs, food, ordering, personal details | 54 |
| Class 2 | Describing places, kitchen, pets, home, family | 51 |
| Class 3 | Where things are, vegetables | 26 |
| Class 4 | Classroom items, everyday verbs | 29 |
| Class 5 | Hobbies and sports | 21 |
| Class 6 | Getting around, transport | 28 |
| Class 7 | Shopping, clothes, discounts | 43 |
| Class 8 | Connectors, souvenirs, photos | 10 |
| Class 1 counters | ひとつ (things), ひとり (people) | 22 |
| Class 4 counters | ほん (long things), さい (age) | 26 |
| Class 6 counters | ふん (minutes), じかん (hours) | 21 |
| Class 7 counters | かい (floors), こ (small items) | 24 |

How the book's quirks were handled:

- **Counters** have only numerals in the book's English column. The app gives them descriptive English ("1 person", "1 long thing", "1 year old", "10th floor"...).
- **Question forms** (いくつ, なんにん, なんぼん…) are kept as cards.
- **Phrases and sentences** (おいくつですか, こちらでおめしあがりですか) sit with the words, marked as phrases.
- **Variants** on one line (ななにん / しちにん, じゅっぽん / じっぽん) stay on one card.
- **Verb group markers** (1), (2), (3) are stored, not shown on the card.
- **Mixed script** (Suica, Tシャツ) is kept. The book's "10%" entries are written out in kana from its romaji.
- **Sapporo-specific** words (the ward names) are kept and can be filtered.
- The book's "word" for 区 is written as "ward". 2割引 is written as "20% off" (the book says 2%).

## 3. Shared vs unique

**Reused as is** from `drill-core`: deck, shuffle, Try again counts, scoring and Weak spots, Timer and the colour bands, settings storage and panel, Rounds panel, `modes: ['read']`, scroll fade, app switcher, phone layout fixes.

**Changes made to the shared core** (optional, so Eigo, Kana and Kanji are unchanged):

1. **Look-alike round is optional.** Hidden when an app supplies no look-alike sets.
2. **Long text fits the card.** Size steps `len1`-`len4` for the card front, Review tiles and chips, measured in ems so Latin digits and kana are sized differently. An `xs` answer size for long English.
3. **Chips without a sample character**: a label and a count.
4. **Pink theme** in `ui.css` (light and dark), `data-theme="pink"`.
5. **App switcher entry** (`switcher.js`) and the sidebar link (`astro.config.mjs`).
6. **Grade flow** (`flow: 'grade'`): Reveal, then Try again / Got it. Button names come from `labels` in the app config. In this flow "Reveal all" is called "Review round".
7. **Reset** is disabled until a round has started (all apps).
8. **Study hook** (`study`): the app draws its own Study page in place of the engine's Preview all.

**Unique to this app:**

- `public/nihongo-drill/data.js`: groups, themes, topic names, word types and the word list (a classic script with globals, so it opens from `file://` like the others).
- `public/nihongo-drill/index.html`: the app config, line-break handling, the Study page and the Settings "Choose by" views.

## 4. Data model

`data.js` defines `NIHONGO_GROUPS`, `NIHONGO_THEMES` (each lists its topic tags), the topic names, and `NIHONGO_TYPES`. Then the word list: a line `@<group>` starts a group, and each word is one line:

```
japanese | english | topic | kind | verb group | word type
ひがし|east|directions|w||noun
```

- `topic`: one of 30 tags. Each belongs to exactly one theme (checked on load).
- `kind`: `w` word, `p` phrase or sentence, `c` counter form.
- `verb group`: 1, 2 or 3 as marked in the book (verbs only).
- `word type`: noun, verb, adj-i, adj-na, adverb, connector, expression or counter.
- A `·` in the Japanese marks where a long phrase may break a line (see decision 12). It is not shown and is not part of the id.
- **Card id** is `<group>:<japanese>` (markers removed). Editing the English or reordering lines is safe; repeating the same Japanese in one group is not. That's why それから can appear in both Class 1 and Class 8.
- Derived on load: `theme` (from the topic), `loanword` (from katakana), `sapporo` (the ward names).
- Stats are saved under `nihongo-drill:stats`, keyed by card id.

## 5. Groups

Three ways to choose, each with its own ticks in Settings:

- **Class**: Classes 1-8, with the counters of Classes 1, 4, 6 and 7 as their own groups. The default selection is Class 1 only (54 cards).
- **Theme** (12): Food & drink, People & family, Home & places, Getting around, Shopping & clothes, Free time, School & language, Time & how often, Counters, Describing words, Actions, Talking. The topic tags show as sub-sections.
- **Word type** (8): nouns & pronouns, verbs (sub-grouped by verb group), i-adjectives, na-adjectives, adverbs & time words, particles & connectors, phrases & sentences, counters (sub-grouped by what they count).

## 6. Card design

- **Front:** the Japanese in Klee One (the textbook handwriting font used in Kana and Kanji), sized by length. Japanese breaks only at the marked points (`word-break: keep-all`).
- **Reveal:** the English as the big answer.
- **Review round tiles:** Japanese on top, shortened English underneath.
- **Study page:** see decision 13.

## 7. Build steps

All done: data transcribed, shared core changes, `index.html`, testing (every card once, long text at phone width, groups filter every round, light and dark), roadmap and README notes, one PR (#5, merged).

## 8. Risks

- **Transcription accuracy.** Typed in by hand from a scan. The data still needs checking against the book, along with the pre-filled word types and themes (tracked in the roadmap).
- **Counters** are the one place where the English was written, not copied.

## 9. Decisions

1. **Pages:** P10 supplied (Class 6, 28 entries). Nothing after Class 8.
2. **Answer** shows the English only. **Open:** an option to show romaji, small, below the Japanese word.
3. **Groups:** the book's Classes 1-8, with each class's counters split out. Themes and word types were added later (decision 13).
4. **Counter labels** written ("1 person", "1 long thing"...).
5. **Verb group markers** kept in the data (`vg`) and shown in the Study page's Type view. **Open:** show them on the card when a verb is revealed.
6. **Phrases and sentences** sit with the words (`kind` = p), and the "Phrases & sentences" word type gathers them. **Open:** an alternative lesson option (study by sentence).
7. **Odd entries** included. 区 is "ward".
8. **Transcription** done by hand; the `data.js` header lists what was changed.
9. **Name, logo and position:** "Nihongo Drill", 語, after Kanji Drill.
10. **Card flow:** no Peek. **Reveal**, then **Try again** or **Got it**. Time is measured to Reveal.
11. **Preview all** (key V before a round): a list of every selected card. *Replaced by the Study page (decision 13).*
12. **Line breaks inside long phrases:** marked by hand with `·` in `data.js` (26 entries), because the browser splits kana-only text badly. Spaces the book wrote are break points too; `a / b` alternatives keep the slash with the first part; endings of one or two kana (か, ね, が) stay with the part before.
13. **Study page and classifications.** Every word has a theme, a word type and a book class, plus the loanword and Sapporo flags. The Study page browses by Theme, Type, Class or **Weak words** (from drill history: missing a lot, needs work, getting there). It flips a card on tap, can hide all English to self-test, searches, filters (Loanwords, Sapporo, My selection) and starts a round on any section.

Also decided: the app is read-only (no Write mode); the Look-alike round is hidden.

## 10. What was built

- `public/nihongo-drill/index.html` and `data.js` (355 cards: 262 class words and 93 counter forms).
- The shared core changes in section 3.
- Study page, and "Choose by" Class / Theme / Type in Settings.

## 11. New ideas to plan: understanding grammar

**Next build targets: 11b (tap to explain) and 11c (words in phrases).** Decisions are in section 12. Colour (11a) is included, on the gloss after Reveal.

The drill shows phrases as one block of kana, which tests recall but doesn't teach how a sentence is put together. Two related ideas:

### 11a. Colour to show the parts of a phrase

Colour each part of a phrase by its role, so the structure is visible at a glance. For example, in こちらで·おめしあがりですか: こちら (place, noun), で (particle), おめしあがり (verb, polite), です (copula), か (question).

- A small palette by role: nouns, verbs, adjectives, **particles** (the most useful to pick out: は, が, を, に, で, の, と, も, か, ね), copula and endings.
- Colours must work in light and dark, sit alongside the pink theme, and not be the only signal (underline or weight too, for colour-blind users). Could be a setting: off, on in Study only, or on everywhere.
- Data: the `·` break markers already split 26 phrases into parts. These could grow into tagged parts, e.g. `こちら[n]·で[p]·おめしあがり[v]·です[cop]·か[q]`, ignored by the card id as the markers are now. Single words could take their colour from their word type.
- Question: colour on the card front (it may give away hints) or only after Reveal and in the Study page?

### 11b. Tap to have a concept explained

Make a coloured part clickable to explain it in more depth:

- **Popup for a particle or word:** tap で to see a short card: what it does (place where an action happens; means, "by"), two or three examples from the book's own words, and how it differs from similar particles (で vs に).
- **Modal for a sentence pattern:** from a phrase, open a fuller explanation of the structure it uses (e.g. "[place] で [verb] ますか", or "[thing] は いくらですか"). Show the parts, what changes for polite or plain speech, other common variations, and links to other cards in the deck that use the same pattern.
- Data: a new file (e.g. `grammar.js`) of particle and pattern notes, keyed by id. Parts in `data.js` link to it, e.g. `で[p:de-place]`, and phrases can name their pattern.
- Where: in the Study page first (no scoring to worry about), then after Reveal on the drill card. Opening a note during a round shouldn't count against the timer.
- The notes are written content, not taken from the book, so they need checking just as carefully as the transcription.

To decide before building: the role palette, the tag syntax in `data.js`, which particles and patterns to cover first (the ones in Classes 1-8), and whether this belongs in `drill-core` or only in Nihongo Drill.

### 11c. Separate words from phrases, and favour phrases

Today words and phrases are mixed in one deck, and the deck is mostly single words: 235 words, 27 phrases and 93 counter forms. The aim is to **learn words in the context they're used in**, so phrases should come first.

- Treat **words** and **phrases** as two separate kinds of card that can be chosen apart.
- **Favour phrases:** a word is mainly met inside a phrase that uses it, and its meaning is learnt from that context. The word on its own becomes a supporting card, not the main one.
- The book has only 27 phrases, so favouring phrases means **adding example phrases** for the words. Each one links to the words it contains (and to the grammar notes in 11b).
- This ties into 11a and 11b: a phrase card is where colour shows the parts, and where tapping a word or particle explains it.

Open questions: where the extra phrases come from and how they're checked, how many per word, how words and phrases are linked in the data, what "favour" means in a round, and how stats for a word and its phrases relate.

## 12. Next build: phrases first, with explanations (decisions)

Covers 11b and 11c, plus the part of 11a that colours the gloss. Decided in Q&A on 2026-12-24.

### Modes

1. **Nihongo Drill is a phrase drill.** **Phrases** is the default mode. **Words review** is a secondary mode, one tap away: a Phrases / Words switch, and each mode keeps its own selection in Settings.
2. **Words review** is the current word drill. It also gains the phrase parts that weren't cards before (decision 6), tagged "from a phrase, not the word list".

### Phrase content

3. **Book only, for now.** No phrases written by Claude. (Exceptions, decided later: words added to fill the travel templates, see 7a; and the 33 **Daily life** phrases, groups `l1`-`l8`, added 2026-12-26 at your request, see "Daily life phrases" below.) The source is the book's 27 phrases. More may come from later scans of the book's lessons.
4. **Templates fill their slot with book words.** Many book phrases have a ～ slot (～に します, ～で かいました, ～に すんでいます, ～ください, ～ばんせん, ～いき, ～じん, ～さい). Each template lists the kinds of word that fit (for example foods for ～に します, shops and places for ～で かいました, wards for ～に すんでいます). Every pairing it allows is checked to make sense.
5. **The template is the card; the slot changes.** Each template is one card in the deck. Each time it's shown, a different fitting word fills the slot. Stats are kept for the template and for each slot word.
6. **Words that fit no template** (for example most vegetables and classroom items) stay in Words review only. The Study page lists the words with no phrase yet, as a to-do for later scans.
7. **Aim:** every word appears in at least one phrase, and common words in two or three, as the book's material allows.
7a. **Slot fillers** (build step 2, in `phrases.js` as `NIHONGO_SLOTS`; 9 book templates, 128 filled phrases; with the 3 Daily life templates, 12 templates and 165 filled phrases):
    - ～に します and ～ください: foods and drinks, the set, single item, spoon, chopsticks; ください also takes ひとつ-とお. Raw meats (ぎゅうにく, ぶたにく, とりにく) are left out: they moved to a new topic, "groceries" (Shopping theme).
    - ～に すんでいます: the ten Sapporo wards (+ く), and kinds of home (アパート, マンション, いっこだて, りょう).
    - ～で かいました: places (station, post office, and the added shops コンビニ and スーパー) with で meaning "at", and ways to pay (credit card, Suica) with で meaning "with". The gloss of で changes with the filler.
    - ～さい: filled with the book's age counter cards as whole phrases (they already end in さい).
    - ～せん, ～ばんせん, ～いき: filled with words **not from the book**, tagged `added`: the three Sapporo subway lines, the numbers 1-10, and stations and terminals (Sapporo, the subway termini, New Chitose Airport, Teine, and JR destinations in and around Sapporo: Hoshimi, Ishikari-Tobetsu, Ebetsu, Kitahiroshima, Chitose, Otaru, Iwamizawa, Tomakomai, Asahikawa).
    - ～じん: filled with eight added countries (にほん, アメリカ, イギリス, オーストラリア, カナダ, ちゅうごく, かんこく, フランス).
    - Filled phrases keep the book's spacing (カレーに します).
    - Daily life: ～は どこですか (8 places), ～を ひとつ ください (foods and drinks), つぎは ～です (9 subway stations, with the added おおどおり and すすきの).

### Phrase card

8. **Front:** the Japanese phrase, plain (no colour, so no hints).
9. **Reveal:** the English meaning, and under it a **word-by-word gloss** (each part with its meaning, or its role for a particle).
10. **Colour by role on the gloss** (from 11a): nouns, verbs, adjectives, particles, copula and endings, with particles standing out. Shown only after Reveal. It must work in light and dark and not rely on colour alone.

### Tap to explain (popup)

11. **Covered in the first build:**
    - **Particles** (は, が, を, に, で, の, と, も, か, ね...): what each one does, examples from the deck, and how it differs from similar particles.
    - **Words in the phrase:** meaning, word type, verb group, and other phrases that use the word.
    - **Verb and adjective forms:** how ます, ました, ますか, です and adjective endings change, linked from the word.
    - *Not in the first build:* the full sentence-pattern modal (11b). It's planned for later.
12. **Available:** on the Study page; on the drill card after Reveal; on the drill card **before** Reveal (a tap there is a hint, so it counts as a Try again); and on Words review cards.
13. Opening a popup doesn't count against the timer.
14. **Notes are written by Claude** and marked unchecked until you approve them, as with the transcription. That includes glosses for phrase parts that weren't cards before.

### Stats

15. Phrases (templates) and words keep **separate scores**.
16. **Linked for Weak spots:** after **Try again** on a phrase, you can tap a part of the gloss to mark the word that tripped you, which adds a miss to that word. You can skip this, and then only the phrase is counted.

### Data (proposed, to settle during the build)

- `data.js`: phrases gain tagged parts in place of the plain `·` markers, e.g. `こちら[n]·で[p:de]·おめしあがり[v:meshiagaru]·です[cop]·か[p:ka]`. Each part links to a word card or a grammar note. Card ids still ignore the tags.
- Templates mark their slot and list what may fill it, e.g. `～[slot:food]·に[p:ni]·します[v:suru]`. A word's topic or a new tag decides what fits.
- `grammar.js` (new): particle and form notes keyed by id, each with an `unchecked` flag.
- The new phrase-part words are added to `data.js`, tagged with where they came from.

### Build order (proposed)

1. Tag the 27 phrases into parts, add the missing words, and write the glosses (for you to check).
2. Templates: slot types and the allowed fillers (for you to check).
3. Phrases / Words modes and the phrase card with its gloss and colour. **Done (2026-12-25):** a Phrases / Words toggle in the header (Phrases by default; phrases are picked by class); templates fill their slot afresh each showing; Reveal shows the English, then each part coloured by role with its gloss and a legend; Study and Settings follow the deck. Words review includes the new and added words from `phrases.js`. Shared-core changes: `back.subHtml` and `setSettings(patch)`. Per-slot-word stats wait for step 5.
4. `grammar.js` notes for the particles and forms used in Classes 1-8 (for you to check), then the popup. **Started (2026-12-25):** 17 notes and 6 form notes written (unchecked); after Reveal, tapping a part of the gloss opens a popup with the part's role and meaning here, its word card, its form note and its grammar note (with "see also" links). `check-phrases.cjs` checks every link and form has a note. Study page: an "i" on each tile opens the phrase (its gloss, tap a part to go into it, and its fill-ins) or the word (and the phrases it's in). Words review: Explain after Reveal, the same word view. Still to do: the popup before Reveal (counts as Try again); the sentence-pattern modal.
   **Review tools (2026-12-25 to 12-26):** `review.html` lists everything to check, with ✓ / ✗ / note and Copy notes. A **Feedback** button on the drill card after Reveal marks that card the same way; it uses the same store and ids (`phrase:`, `fill:`, `word:`), so marks show in both. When Claude acts on a note or ✗, it records the item in `review-done.js` instead of deleting the note: the review page greys it out and Copy notes leaves it out; changing the note opens it again.
5. Linked Weak spots, and the Study page's "no phrase yet" list.
6. Test, roadmap, PR. **PR #6 opened (2026-12-26)** with steps 1-4 so far; it deploys when merged.

### Daily life phrases (added 2026-12-26)

33 phrases for living in Sapporo, **not from the book**, written by Claude: groups `l1`-`l8` in `data.js` (Life: help, greetings, konbini, restaurant, rubbish, snow, subway, doctor), tagged `life`. Their parts, 34 new words (two of them stations, tagged `added`) and three templates (～は どこですか, ～を ひとつ ください, つぎは ～です) are in `phrases.js`. The polite お is split off their verbs, as in the book's phrases (お·もち, お·きまり, お·つけします; decided 2026-12-26). There are 10 new grammar notes (は, が, の, から "because", greetings, しつれいします, めいさま) and 4 new forms (ません, the dictionary form, ない, the "can" form) in `grammar.js`. Settings shows them as a "Daily life" block next to Classes. On the review page they're never hidden as "Claude: looks good". Checked so far: the phrase cards (31 of 32 good; the bad one replaced, and しつれいします added). Their parts, new words, filled phrases and notes are still to check (REVIEW.md section 8).

### Still open

- Whether colour and the popup belong in `drill-core` or only in Nihongo Drill (it can start in Nihongo Drill).
- The exact colours for each role.
- Which counters templates (～ほん, ～かい...) count as phrases or stay as counter cards. (～さい is a phrase filled from the age cards; the counter cards stay in Words review.)
- The numbers 1-10 (added) have topic `counters`, but they aren't counter forms: the Study page's counter sub-groups need a place for them.
