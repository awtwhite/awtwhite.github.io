# Nihongo Drill: things to check

Data typed in or written by Claude that needs a human check against the book (or common sense). Tick an item when it's checked; if you change your mind about something, note what was decided and when in **Decided** at the bottom.

To see the data as you check it:

- `node src/nihongo-drill/tools/check-phrases.cjs`: checks the phrase tagging is consistent, and lists the grammar notes needed.
- `node src/nihongo-drill/tools/expand-slots.cjs`: prints every filled phrase with its English (110 so far).

Both should end with `OK`. Run them again after any change to `data.js` or `phrases.js`.

## 1. Transcription (`public/nihongo-drill/data.js`)

Typed in by hand from the scan of *はじめての にほんごくらす 2*.

- [ ] Read the whole word list against the book, class by class (Japanese and English).
- [ ] 区: the book's English says "word"; written as **"ward"**.
- [ ] ２わりびき: the book says "2% discount"; written as **"20% off"** (2割引 is 20% off).
- [ ] 10% and 10%びき: the book prints only "10%"; written out in kana from its romaji (じゅっ·パーセント, じゅっ·パーセントびき).
- [ ] Counters: the book gives only numerals; the English was written to say which counter ("1 person", "1 long thing", "1 year old", "10th floor"...).

## 2. Word types and themes (`data.js`)

Pre-filled from topic, kind and word ending, then hand-corrected.

- [ ] Word types: 168 nouns, 34 verbs, 11 い-adjectives, 7 な-adjectives, 8 adverbs, 7 connectors, 27 phrases, 93 counters. Easiest to check on the Study page, Type view.
- [ ] Themes: each of the 30 topic tags sits in one of the 12 themes (`NIHONGO_THEMES`). Study page, Theme view.
- [ ] Counter sub-groups (items, people, long things, age...) are worked out from the English: check each counter lands in the right one.

## 3. Phrase parts (`phrases.js`, `NIHONGO_PHRASE_PARTS`)

The 27 book phrases split into parts, each with a gloss in context, a role, a link and a verb form.

- [ ] Read every part's **gloss** (what it means in that phrase).
- [ ] Verb endings stay attached (かいました is one part; the forms popup explains ました). Or split them into their own parts?
- [ ] The polite お is split off only where the word is used without it too (お·いくつ, (お)·ひさしぶり); it stays attached in おねがい, おめしあがり, おつけします.
- [ ] いらっしゃいませ is kept whole, not split into its grammar.
- [ ] Suffix cards (～じん, ～さい, ～せん, ～ばんせん, ～いき, ～ください) link to grammar notes, not to new word cards.
- [ ] Glosses that explain rather than translate: ありました "(it) was there: found it", いました "(they) were there: found them", けっこう "fine as it is: no need".

## 4. New words from the phrases (`phrases.js`, `NIHONGO_NEW_WORDS`, tagged `phrase`)

18 words found inside the phrases that weren't cards. They join Words review once checked.

- [ ] English, topic, word type and class for each: ひさしぶり, にほんご, なん / なに, します, そう, めしあがります, できます, しつれい, すみます, かいます, おちゃ, いれます, おねがい, あたためます, つけます, けっこう, だいじょうぶ, タッチします.
- [ ] Verb groups (the book marks these on its own verbs, but not on these): めしあがります 1, すみます 1, かいます 1, できます 2, いれます 2, あたためます 2, つけます 2, します 3, タッチします 3.

## 5. Words added to fill templates (`phrases.js`, tagged `added`)

21 words **not from the book**, added so the travel templates have something to fill them.

- [ ] Sapporo subway lines: なんぼく (Namboku), とうざい (Tozai), とうほう (Toho).
- [ ] Stations and terminals: さっぽろ, あさぶ, まこまない, みやのさわ, しん·さっぽろ, さかえまち, ふくずみ, しんちとせ·くうこう. Right names and readings? Any to add (e.g. JR destinations such as おたる)?
- [ ] Numbers 1-10 (いち ... じゅう), used for ～ばんせん.

## 6. Slot fillers (`phrases.js`, `NIHONGO_SLOTS`)

Run `expand-slots.cjs` and read the list.

- [ ] Every filled phrase makes sense, and its English reads well.
- [ ] ～に します includes raw meats (ぎゅうにく, ぶたにく, とりにく), which read oddly in a restaurant. Keep or drop?
- [ ] ～で かいました has only two places (えき, ゆうびんきょく): the deck has no shops. Add コンビニ (not in the book) or wait for more scans?
- [ ] ～ください takes ひとつ to いつつ only. Go up to とお?
- [ ] ～さい is filled with the book's age cards as whole phrases (they already end in さい).
- [ ] ～じん has no fillers: the book has no countries. Leave until more scans, or add some?

## 7. Grammar notes (`grammar.js`, build step 4: not written yet)

- [ ] Check each note when written: particles (で ×2, に ×2, を, が, か, ね), です, the polite お, ください, いらっしゃいませ, and the suffixes じん, さい, せん, ばんせん, いき.

## Decided

Record decisions here as items are checked, with the date, e.g. *2026-12-24: raw meats kept in ～に します (fine for choosing a dish's meat).*
