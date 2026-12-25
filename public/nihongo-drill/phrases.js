/*
 * nihongo-drill phrase parts (PLAN.md section 12, build step 1). Loaded by index.html (Phrases mode) and review.html.
 * Written by Claude from the book's 27 phrases: please check every gloss and tag.
 *
 * NIHONGO_PHRASE_PARTS: each phrase starts with "@<card id>" (the id from data.js: group + japanese, no "·"),
 * then one line per part, in order:
 *
 *   text | gloss | role | link | form
 *
 *   text   the part as written. The parts joined together must give the phrase exactly (spaces ignored).
 *          (brackets) mark a part the book shows as optional, e.g. (お)ひさしぶりです.
 *   gloss  what the part means here, in this phrase (shown in the word-by-word breakdown on Reveal).
 *   role   for the colour and the popup:
 *            n noun or pronoun · v verb · adj-i · adj-na · adv adverb · p particle · cop です
 *            pre prefix (お) · suf suffix (じん, さい...) · exp fixed expression, not split · slot the ～
 *   link   what the popup opens:
 *            c7:こちら   a word card in data.js (by its id)
 *            +かいます    a new word (NIHONGO_NEW_WORDS below; joins Words review once checked)
 *            de-place    a grammar note (grammar.js, to be written in build step 4)
 *            empty for a slot (what fills it is build step 2)
 *   form   verbs and です only: the form used, for the "forms" popup
 *            masu, mashita, te-imasu, te (て form), o-desu (honorific お～です), o-shimasu (humble お～します)
 *
 * Choices made (please check):
 *   - Verbs stay one part with their ending (かいました, すんでいます); the ending is explained by the form,
 *     not split into its own coloured part.
 *   - The polite お is split off only where the word is used without it too: お·いくつ, (お)·ひさしぶり.
 *     In おねがい, おめしあがり and おつけします it stays attached (and the form note explains お～です / お～します).
 *   - か and ね at the end are particles (role p), with their own notes.
 *   - いらっしゃいませ is kept whole (exp): splitting it (honorific "come" + polite command) isn't useful at this level.
 *   - Suffix-like book cards (～じん, ～さい, ～せん, ～ばんせん, ～いき, ～ください) link to grammar notes, not new word
 *     cards, because the phrase card already is that word.
 */
const NIHONGO_PHRASE_PARTS = `
@c1:（お）ひさしぶりです
(お) | (polite) | pre | o-prefix |
ひさしぶり | a long time since | adj-na | +ひさしぶり |
です | it is | cop | desu | masu

@c1:～じん
～ | (a country) | slot | |
じん | person from | suf | jin |

@c1:にほんごで なんですか
にほんご | Japanese (the language) | n | +にほんご |
で | in (by means of) | p | de-means |
なん | what | n | +なん |
です | is it | cop | desu | masu
か | ? (question) | p | ka |

@c1:～に します
～ | (food or drink) | slot | |
に | (decide) on | p | ni-choice |
します | (I'll) have, decide | v | +します | masu

@c1:いらっしゃいませ
いらっしゃいませ | welcome (to the shop) | exp | irasshaimase |

@c1:そうですね
そう | so, that way | adv | +そう |
です | it is | cop | desu | masu
ね | hmm / isn't it | p | ne |

@c1:～ください
～ | (the thing you want) | slot | |
ください | please (give me) | v | kudasai |

@c1:こちらでおめしあがりですか
こちら | here (polite) | n | c7:こちら |
で | at (where it happens) | p | de-place |
おめしあがり | eating (honorific) | v | +めしあがります | o-desu
です | is it | cop | desu | masu
か | ? (question) | p | ka |

@c1:～さい
～ | (a number) | slot | |
さい | years old | suf | sai |

@c1:できましたか
できました | was done, finished | v | +できます | mashita
か | ? (question) | p | ka |

@c2:しつれいですが
しつれい | rude | adj-na | +しつれい |
です | it is | cop | desu | masu
が | but... (softens what follows) | p | ga-but |

@c2:おいくつですか
お | (polite) | pre | o-prefix |
いくつ | how many (years) | n | n1:いくつ |
です | is it | cop | desu | masu
か | ? (question) | p | ka |

@c2:～に すんでいます
～ | (a place) | slot | |
に | in (where you are) | p | ni-place |
すんでいます | (I) live | v | +すみます | te-imasu

@c2:どこで かいましたか
どこ | where | n | c3:どこ |
で | at (where it happens) | p | de-place |
かいました | (you) bought | v | +かいます | mashita
か | ? (question) | p | ka |

@c2:～で かいました
～ | (a shop or place) | slot | |
で | at (where it happens) | p | de-place |
かいました | (I) bought | v | +かいます | mashita

@c3:（おちゃを）いれます
(おちゃ) | tea | n | +おちゃ |
(を) | (marks what is acted on) | p | wo |
いれます | (I'll) make, pour | v | +いれます | masu

@c3:ありました
ありました | (it) was there: found it | v | c2:あります | mashita

@c3:いました
いました | (they) were there: found them | v | c2:います | mashita

@c6:～せん
～ | (a line's name) | slot | |
せん | line | suf | sen |

@c6:～ばんせん
～ | (a number) | slot | |
ばんせん | platform number | suf | bansen |

@c6:～いき
～ | (a place) | slot | |
いき | bound for | suf | iki |

@c7:おねがいします
おねがい | a request | n | +おねがい |
します | (I) make | v | +します | masu

@c7:あたためますか
あたためます | (shall I) warm (it) | v | +あたためます | masu
か | ? (question) | p | ka |

@c7:けっこうです
けっこう | fine as it is: no need | adj-na | +けっこう |
です | it is | cop | desu | masu

@c7:おつけしますか
おつけします | (shall I) add (it for you) | v | +つけます | o-shimasu
か | ? (question) | p | ka |

@c7:だいじょうぶです
だいじょうぶ | all right | adj-na | +だいじょうぶ |
です | it is | cop | desu | masu

@c7:タッチしてください
タッチして | touch (and...) | v | +タッチします | te
ください | please | v | kudasai |
`;

/*
 * NIHONGO_NEW_WORDS: words that are not cards yet (PLAN.md decision 2).
 * Same line format as data.js, plus a tags column:  japanese | english | topic | kind | verb group | word type | tags
 *   tags   phrase   found inside one of the book's phrases
 *          added    NOT in the book: added to fill a template's slot (countries, shops, Sapporo lines, stations, numbers)
 *          sapporo  Sapporo-specific (joins the Sapporo filter, like the ward names)
 * Each goes in the class of the phrase it belongs to. Once checked, they move into data.js and join Words review.
 */
const NIHONGO_NEW_WORDS = `
@c1
にほん|Japan|places|w||noun|added
アメリカ|America, the USA|places|w||noun|added
イギリス|Britain, the UK|places|w||noun|added
オーストラリア|Australia|places|w||noun|added
カナダ|Canada|places|w||noun|added
ちゅうごく|China|places|w||noun|added
かんこく|South Korea|places|w||noun|added
フランス|France|places|w||noun|added
ひさしぶり|a long time (since last time)|greetings|w||adj-na|phrase
にほんご|Japanese (language)|language|w||noun|phrase
なん / なに|what|language|w||noun|phrase
します|do; (with に) decide on, have|verbs|w|3|verb|phrase
そう|so, that way|conversation|w||adverb|phrase
めしあがります|eat, drink (honorific)|verbs|w|1|verb|phrase
できます|be done, be ready; can do|verbs|w|2|verb|phrase
@c2
しつれい|rude, impolite|conversation|w||adj-na|phrase
すみます|live (in a place)|verbs|w|1|verb|phrase
かいます|buy|verbs|w|1|verb|phrase
コンビニ|convenience store|shopping|w||noun|added
スーパー|supermarket|shopping|w||noun|added
@c3
おちゃ|tea, green tea|drinks|w||noun|phrase
いれます|make, pour (tea); put in|verbs|w|2|verb|phrase
@c6
いち|one (1)|counters|w||noun|added
に|two (2)|counters|w||noun|added
さん|three (3)|counters|w||noun|added
よん|four (4)|counters|w||noun|added
ご|five (5)|counters|w||noun|added
ろく|six (6)|counters|w||noun|added
なな|seven (7)|counters|w||noun|added
はち|eight (8)|counters|w||noun|added
きゅう|nine (9)|counters|w||noun|added
じゅう|ten (10)|counters|w||noun|added
なんぼく|Namboku (subway line)|travel|w||noun|added,sapporo
とうざい|Tozai (subway line)|travel|w||noun|added,sapporo
とうほう|Toho (subway line)|travel|w||noun|added,sapporo
さっぽろ|Sapporo|travel|w||noun|added,sapporo
あさぶ|Asabu (station)|travel|w||noun|added,sapporo
まこまない|Makomanai (station)|travel|w||noun|added,sapporo
みやのさわ|Miyanosawa (station)|travel|w||noun|added,sapporo
しん·さっぽろ|Shin-Sapporo (station)|travel|w||noun|added,sapporo
さかえまち|Sakaemachi (station)|travel|w||noun|added,sapporo
ふくずみ|Fukuzumi (station)|travel|w||noun|added,sapporo
しんちとせ·くうこう|New Chitose Airport|travel|w||noun|added,sapporo
ほしみ|Hoshimi (JR station)|travel|w||noun|added,sapporo
いしかり·とうべつ|Ishikari-Tobetsu (JR station)|travel|w||noun|added,sapporo
えべつ|Ebetsu (JR station)|travel|w||noun|added,sapporo
きたひろしま|Kitahiroshima (JR station)|travel|w||noun|added,sapporo
ちとせ|Chitose (JR station)|travel|w||noun|added,sapporo
おたる|Otaru (JR station)|travel|w||noun|added,sapporo
いわみざわ|Iwamizawa (JR station)|travel|w||noun|added,sapporo
とまこまい|Tomakomai (JR station)|travel|w||noun|added,sapporo
あさひかわ|Asahikawa (JR station)|travel|w||noun|added,sapporo
@c7
おねがい|a request, a favour|conversation|w||noun|phrase
あたためます|warm up, heat|verbs|w|2|verb|phrase
つけます|attach, add|verbs|w|2|verb|phrase
けっこう|fine; enough (no, thank you)|conversation|w||adj-na|phrase
だいじょうぶ|all right, OK|conversation|w||adj-na|phrase
タッチします|touch (a card on a reader)|verbs|w|3|verb|phrase
`;

/*
 * NIHONGO_SLOTS: what may fill the ～ of a template phrase (PLAN.md decisions 4-5, build step 2).
 * Written by Claude from the deck's own words: please check that every pairing makes sense.
 *
 * The template stays one card; each time it is shown, one filler is picked from its groups.
 * Each template:
 *   en       the English with {x} where the filler's English goes (replaces the card's "~" English)
 *   groups   one or more sets of fillers. A group gives:
 *     topics   every word card with one of these topics (counters, phrases and "how many?" words are skipped)
 *     words    and/or these word cards, by id
 *     not      minus these
 *     en       optional: this group's own English pattern
 *     parts    optional: change a part's gloss and link for this group, by the part's text
 *              ("で": ["with (paying by)", "de-means"])
 *     after    optional: a part added straight after the filler (e.g. く after a ward name)
 *     whole    optional: the filler is the whole phrase, not just the ～ (the age cards already end in さい)
 *   say      the filler's English in this template, where the card's own English doesn't read well
 *
 * Fillers can be deck cards or new words (NIHONGO_NEW_WORDS), by id. The filled phrase keeps the book's
 * spacing (カレーに します).
 * ～じん, ～せん, ～ばんせん and ～いき are filled with words that are NOT from the book (tagged "added"), as are the
 * shops in ～で かいました. Raw meats (topic "groceries") don't fill the restaurant templates.
 */
const NIHONGO_SLOTS = {
  'c1:～に します': {
    en: "I'll have {x}",
    groups: [
      {topics: ['food', 'drinks']},
      {words: ['c1:セット', 'c1:たんぴん']},
    ],
    say: {'c3:おちゃ': 'green tea', 'c1:セット': 'the set', 'c1:たんぴん': 'it on its own (not the set)', 'c1:なまビール': 'a draft beer',
          'c7:こんぶ': 'kelp (rice ball)', 'c7:たらこ': 'cod roe (rice ball)', 'c7:うめ': 'plum (rice ball)',
          'c7:おにぎり': 'a rice ball', 'c7:チョコレートケーキ': 'the chocolate cake', 'c7:チーズケーキ': 'the cheesecake'},
  },
  'c1:～ください': {
    en: '{x}, please',
    groups: [
      {topics: ['food', 'drinks']},
      {words: ['c1:セット', 'c7:スプーン', 'c7:はし']},
      {words: ['n1:ひとつ', 'n1:ふたつ', 'n1:みっつ', 'n1:よっつ', 'n1:いつつ', 'n1:むっつ', 'n1:ななつ', 'n1:やっつ', 'n1:ここのつ', 'n1:とお']},
    ],
    say: {'c3:おちゃ': 'green tea', 'c1:セット': 'the set', 'c1:なまビール': 'a draft beer', 'c7:スプーン': 'a spoon', 'c7:おにぎり': 'a rice ball',
          'c7:こんぶ': 'kelp (rice ball)', 'c7:たらこ': 'cod roe (rice ball)', 'c7:うめ': 'plum (rice ball)',
          'n1:ひとつ': 'one', 'n1:ふたつ': 'two', 'n1:みっつ': 'three', 'n1:よっつ': 'four', 'n1:いつつ': 'five',
          'n1:むっつ': 'six', 'n1:ななつ': 'seven', 'n1:やっつ': 'eight', 'n1:ここのつ': 'nine', 'n1:とお': 'ten'},
  },
  'c2:～に すんでいます': {
    en: 'I live in {x}',
    groups: [
      {words: ['c1:ちゅうおう', 'c1:きた', 'c1:ひがし', 'c1:しろいし', 'c1:あつべつ', 'c1:とよひら', 'c1:きよた',
               'c1:みなみ', 'c1:にし', 'c1:ていね'],
       after: 'く | ward | n | c1:く', en: 'I live in {x} ward'},
      {words: ['c2:アパート', 'c2:マンション', 'c2:いっこだて', 'c2:りょう']},
    ],
    say: {'c1:ちゅうおう': 'Chuo', 'c1:きた': 'Kita (north)', 'c1:ひがし': 'Higashi (east)', 'c1:みなみ': 'Minami (south)',
          'c1:にし': 'Nishi (west)', 'c1:しろいし': 'Shiroishi', 'c1:あつべつ': 'Atsubetsu', 'c1:とよひら': 'Toyohira',
          'c1:きよた': 'Kiyota', 'c1:ていね': 'Teine',
          'c2:アパート': 'an apartment', 'c2:マンション': 'a condominium', 'c2:いっこだて': 'a house', 'c2:りょう': 'a dormitory'},
  },
  'c2:～で かいました': {
    en: 'I bought it at {x}',
    groups: [
      {words: ['c2:えき', 'c6:ゆうびんきょく', 'c2:コンビニ', 'c2:スーパー']},
      {words: ['c4:クレジットカード', 'c7:Suica'], en: 'I bought it with {x}',
       parts: {'で': ['with (paying by)', 'de-means']}},
    ],
    say: {'c2:えき': 'the station', 'c6:ゆうびんきょく': 'the post office', 'c2:コンビニ': 'the convenience store', 'c2:スーパー': 'the supermarket', 'c4:クレジットカード': 'a credit card', 'c7:Suica': 'Suica'},
  },
  'c1:～じん': {
    en: '{x}',
    groups: [{words: ['c1:にほん', 'c1:アメリカ', 'c1:イギリス', 'c1:オーストラリア', 'c1:カナダ', 'c1:ちゅうごく', 'c1:かんこく', 'c1:フランス']}],
    say: {'c1:にほん': 'a Japanese person', 'c1:アメリカ': 'an American', 'c1:イギリス': 'a British person',
          'c1:オーストラリア': 'an Australian', 'c1:カナダ': 'a Canadian', 'c1:ちゅうごく': 'a Chinese person',
          'c1:かんこく': 'a Korean person', 'c1:フランス': 'a French person'},
  },
  'c1:～さい': {
    en: '{x}',
    groups: [
      {words: ['n4:いっさい', 'n4:にさい', 'n4:さんさい', 'n4:よんさい', 'n4:ごさい', 'n4:ろくさい', 'n4:ななさい', 'n4:はっさい',
               'n4:きゅうさい', 'n4:じゅっさい/じっさい', 'n4:じゅういっさい', 'n4:じゅうにさい', 'n4:じゅうはっさい',
               'n4:にじゅっさい/はたち'],
       whole: true},
    ],
  },
  'c6:～せん': {
    en: 'the {x} line',
    groups: [{words: ['c6:なんぼく', 'c6:とうざい', 'c6:とうほう']}],
    say: {'c6:なんぼく': 'Namboku', 'c6:とうざい': 'Tozai', 'c6:とうほう': 'Toho'},
  },
  'c6:～ばんせん': {
    en: 'platform {x}',
    groups: [{words: ['c6:いち', 'c6:に', 'c6:さん', 'c6:よん', 'c6:ご', 'c6:ろく', 'c6:なな', 'c6:はち', 'c6:きゅう', 'c6:じゅう']}],
    say: {'c6:いち': '1', 'c6:に': '2', 'c6:さん': '3', 'c6:よん': '4', 'c6:ご': '5',
          'c6:ろく': '6', 'c6:なな': '7', 'c6:はち': '8', 'c6:きゅう': '9', 'c6:じゅう': '10'},
  },
  'c6:～いき': {
    en: 'bound for {x}',
    groups: [{words: ['c6:さっぽろ', 'c6:あさぶ', 'c6:まこまない', 'c6:みやのさわ', 'c6:しんさっぽろ', 'c6:さかえまち',
                      'c6:ふくずみ', 'c6:しんちとせくうこう', 'c1:ていね',
                      'c6:ほしみ', 'c6:いしかりとうべつ', 'c6:えべつ', 'c6:きたひろしま', 'c6:ちとせ', 'c6:おたる', 'c6:いわみざわ', 'c6:とまこまい', 'c6:あさひかわ']}],
    say: {'c6:あさぶ': 'Asabu', 'c6:まこまない': 'Makomanai', 'c6:みやのさわ': 'Miyanosawa', 'c6:しんさっぽろ': 'Shin-Sapporo',
          'c6:さかえまち': 'Sakaemachi', 'c6:ふくずみ': 'Fukuzumi', 'c1:ていね': 'Teine',
          'c6:ほしみ': 'Hoshimi', 'c6:いしかりとうべつ': 'Ishikari-Tobetsu', 'c6:えべつ': 'Ebetsu', 'c6:きたひろしま': 'Kitahiroshima', 'c6:ちとせ': 'Chitose', 'c6:おたる': 'Otaru', 'c6:いわみざわ': 'Iwamizawa', 'c6:とまこまい': 'Tomakomai', 'c6:あさひかわ': 'Asahikawa'},
  },
};
