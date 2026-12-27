# Nihongo Drill: things to check

Data typed in or written by Claude that needs a human check against the book (or common sense). Tick an item when it's checked; if you change your mind about something, note what was decided and when in **Decided** at the bottom.

**The easiest way to check: the review page**, `/nihongo-drill/review.html` (with the dev server running: http://localhost:4321/nihongo-drill/review.html). It shows everything below, with the phrase parts coloured, and lets you mark each item good or bad and suggest a change. Marks are saved in the browser; **Copy notes** gives a list to paste back to Claude, who updates the data and records the decisions here.

You can also mark a card while drilling: after Reveal, **Feedback** on the card gives the same ✓ / ✗ / note, saved to the same place, so it shows on the review page too.

When Claude has made the change a note or ✗ asks for, it lists the item in `public/nihongo-drill/review-done.js` instead of deleting your note. The review page shows it greyed out as **Done** (there's a Done filter), and Copy notes leaves it out. Edit the note or the mark to open it again.

From the command line:

- `node src/nihongo-drill/tools/check-phrases.cjs`: checks the phrase tagging is consistent, and lists the grammar notes needed.
- `node src/nihongo-drill/tools/expand-slots.cjs`: prints every filled phrase with its English (165 so far, from 12 templates).

Both should end with `OK`. Run them again after any change to `data.js` or `phrases.js`.

## 1. Transcription (`public/nihongo-drill/data.js`)

Typed in by hand from the scan of *はじめての にほんごくらす 2*.

- [ ] Read the whole word list against the book, class by class (Japanese and English). **Nouns done** (168); still to check: verbs, adjectives, adverbs, connectors, phrases and counters (187).
- [x] 区: the book's English says "word"; written as **"ward"**.
- [x] ２わりびき: the book says "2% discount"; written as **"20% off"** (2割引 is 20% off).
- [x] 10% and 10%びき: the book prints only "10%"; written out in kana from its romaji (じゅっ·パーセント, じゅっ·パーセントびき).
- [x] Counters: the book gives only numerals; the English was written to say which counter ("1 person", "1 long thing", "1 year old", "10th floor"...).

## 2. Word types and themes (`data.js`)

Pre-filled from topic, kind and word ending, then hand-corrected.

- [ ] Word types (the book's 355 cards): 168 nouns (**checked**), 34 verbs, 11 い-adjectives, 7 な-adjectives, 8 adverbs, 7 connectors, 27 phrases, 93 counters. Easiest to check on the Study page, Type view.
- [ ] Themes: each of the 34 topic tags sits in one of the 13 themes (`NIHONGO_THEMES`). Study page, Theme view. Added since: topic "groceries" (Shopping), and a "Daily life" theme with topics rubbish, weather and health.
- [x] Counter sub-groups (items, people, long things, age...) are worked out from the English: check each counter lands in the right one.

## 3. Phrase parts (`phrases.js`, `NIHONGO_PHRASE_PARTS`)

The 27 book phrases split into parts, each with a gloss in context, a role, a link and a verb form. (The Daily life phrases are in section 8.)

- [ ] Read every part's **gloss** (what it means in that phrase).
- [x] Verb endings stay attached (かいました is one part; the forms popup explains ました). Or split them into their own parts?
- [x] The polite お is split off where the word is used without it too (お·いくつ, (お)·ひさしぶり), and since 2026-12-26 in the お～です / お～します verbs too (お·めしあがり, お·つけします). It stays attached in おねがい.
- [x] いらっしゃいませ is kept whole, not split into its grammar.
- [x] Suffix cards (～じん, ～さい, ～せん, ～ばんせん, ～いき, ～ください) link to grammar notes, not to new word cards.
- [ ] Glosses that explain rather than translate: ありました "(it) was there: found it", いました "(they) were there: found them", けっこう "fine as it is: no need".

## 4. New words from the phrases (`phrases.js`, `NIHONGO_NEW_WORDS`, tagged `phrase`)

18 words found inside the phrases that weren't cards. They join Words review once checked.

- [ ] English, topic, word type and class for each: ひさしぶり, にほんご, なん / なに, します, そう, めしあがります, できます, しつれい, すみます, かいます, おちゃ, いれます, おねがい, あたためます, つけます, けっこう, だいじょうぶ, タッチします.
- [ ] Verb groups (the book marks these on its own verbs, but not on these): めしあがります 1, すみます 1, かいます 1, できます 2, いれます 2, あたためます 2, つけます 2, します 3, タッチします 3.

## 5. Words added to fill templates (`phrases.js`, tagged `added`)

40 words **not from the book**, added so the templates have something to fill them (the travel templates, ～じん and ～で かいました). Two more for the Daily life subway template are in section 8.

- [ ] Sapporo subway lines: なんぼく (Namboku), とうざい (Tozai), とうほう (Toho).
- [ ] Stations and terminals: さっぽろ, あさぶ, まこまない, みやのさわ, しん·さっぽろ, さかえまち, ふくずみ, しんちとせ·くうこう. Right names and readings?
- [ ] JR stations added 2026-12-25 for ～いき: ほしみ, いしかり·とうべつ, えべつ, きたひろしま, ちとせ, おたる, いわみざわ, とまこまい, あさひかわ. Right names, readings and English?
- [ ] Numbers 1-10 (いち ... じゅう), used for ～ばんせん.

## 6. Slot fillers (`phrases.js`, `NIHONGO_SLOTS`)

Run `expand-slots.cjs` and read the list.

- [ ] Every filled phrase makes sense, and its English reads well.
- [x] ～に します included raw meats: now left out of the restaurant templates, and moved to topic "groceries".
- [x] ～で かいました had no shops: added コンビニ and スーパー.
- [x] Added shops コンビニ (convenience store) and スーパー (supermarket): right words and English?
- [x] ～ください now goes up to とお.
- [x] ～さい is filled with the book's age cards as whole phrases (they already end in さい).
- [x] ～じん had no fillers: added eight countries.
- [x] Added countries for ～じん (にほん, アメリカ, イギリス, オーストラリア, カナダ, ちゅうごく, かんこく, フランス): right ones, and the English ("a Japanese person", "an American"...)?

## 7. Grammar notes (`grammar.js`, the tap-to-explain popup)

Written by Claude on 2026-12-25, not checked. On the review page, section 7.

- [ ] Particles and endings: で ×2, に ×2, を, が, か, ね, です, the polite お, ください, いらっしゃいませ.
- [ ] Suffixes: じん, さい, せん, ばんせん, いき.
- [ ] Verb forms: ます, ました, ています, て form, お～です, お～します.
- [ ] Added 2026-12-26 for the Daily life phrases: は, が (subject), の, から (because), おはようございます, おつかれさまです, いってきます / いってらっしゃい, ただいま / おかえりなさい, しつれいします, ～めいさま; forms ません, dictionary form, ない, the "can" form (はなせます). The お note now covers ご and お～です / お～します.

## 8. Daily life phrases (groups l1-l8, **not from the book**)

33 phrases for living in Sapporo, written by Claude on 2026-12-26: help, greetings, konbini, restaurant, rubbish, snow, subway, doctor. In `data.js` (tagged `life`), with their parts, words and templates in `phrases.js`.

- [x] The phrase cards: 31 of the first 32 good. えいごは だいじょうぶですか replaced by えいごを はなせますか.
- [ ] The two added since: えいごを はなせますか, しつれいします.
- [ ] Parts and glosses (review page, section 3).
- [ ] 32 new words from inside them, and the stations おおどおり and すすきの (review page, sections 4 and 5).
- [ ] Filled phrases from ～は どこですか, ～を ひとつ ください and つぎは ～です (review page, section 6).

## Decided

Record decisions here as items are checked, with the date.

- **2026-12-24:** all **nouns & pronouns** in the book's word list (168) are good: Japanese, English, type and theme. That includes the deliberate changes 区 = "ward", ２わりびき = "20% off", and the two 10% entries written in kana. The review page no longer shows them ("Show approved" lists them). Nouns among the new and added words (sections 4 and 5) are still to check.
- **2026-12-24:** the counters' descriptive English ("1 person", "1 long thing"...) and the counter sub-groups are good.
- **2026-12-25:** Claude went through everything still to check (not against the book) and flagged 7 items, all accepted and fixed: verb groups filled in for あります 1, います 2, きがえます 2 (the book doesn't mark them); めしあがります moved to topic "verbs" (it was "restaurant"); こんぶ / たらこ / うめ ください now say "(rice ball)", as in ～に します. The other items Claude thought looked right are hidden on the review page ("Show Claude-checked") but are still not checked against the book. The 10 questions on the page are still open.
- **2026-12-25:** questions answered. Kept as they are: verb endings stay attached, the polite お rule, いらっしゃいませ whole, suffix cards link to grammar notes, ～さい filled with whole age cards. Changed: raw meats are out of the restaurant templates and moved to a new topic "groceries" (Shopping theme); two shops added (コンビニ, スーパー); ～ください goes up to とお; ～じん filled with eight added countries. The added countries and shops were then checked good. Still open: more stations.
- **2026-12-25:** more stations: add some in and around Sapporo (nine JR destinations added for ～いき). The items Claude marked "looks good" stay accepted for now (still not checked against the book).
- **2026-12-26:** Daily life phrases (groups l1-l8, not from the book): 31 of the 32 marked good. えいごは だいじょうぶですか was marked bad and is replaced by **えいごを はなせますか** "Can you speak English?" (new form note: potential). Added **しつれいします** "Excuse me (going in or leaving)" to Life: greetings, from the earlier note on しつれいですが, with a grammar note. Their parts, new words, filled phrases and notes are still to check.
- **2026-12-26:** the polite お is now split off the verbs in お～です / お～します too, from your note on おはしは おつけしますか: お·つけします (both phrases), お·めしあがり, お·もち, お·きまり. It stays attached in おねがい. This replaces the お rule from 2026-12-25.
- **2026-12-26:** review notes Claude has acted on are now marked **Done** in `review-done.js` instead of being deleted. The 5 answered questions from 2026-12-25 are marked done. (Three notes handled earlier the same day were deleted before this existed: the bad mark on えいごは だいじょうぶですか, the note on しつれいですが and the note on おはしは おつけしますか. All three are recorded above.)
