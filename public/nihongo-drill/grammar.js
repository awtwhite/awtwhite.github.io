/*
 * nihongo-drill grammar notes for the tap-to-explain popup (PLAN.md section 12, build step 4).
 * Written by Claude for Classes 1-8 and the Daily life phrases (l1-l8, 2026-12-26): NOT CHECKED YET. Please check each one (REVIEW.md section 7, and the review page).
 *
 * NIHONGO_GRAMMAR: one note per id that phrases.js links to (the parts' link column).
 * NIHONGO_FORMS:   one note per verb form (the parts' form column).
 *
 * Each note:
 *   title     short heading (the Japanese, then what it does)
 *   body      a few plain sentences. Kept short: it's read in the middle of a drill.
 *   examples  [japanese, english] pairs, from the book's phrases where possible
 *   see       optional: ids of related notes, shown as links
 */
const NIHONGO_GRAMMAR = {
  'de-place': {
    title: 'で: where something happens',
    body: 'で after a place says where an action happens: "at" or "in". The action is a verb (buy, eat, study...). '
        + 'For where something simply is, or where you live, use に instead.',
    examples: [['えきで かいました', 'I bought it at the station'], ['こちらで おめしあがりですか', 'Will you be eating here?'], ['どこで かいましたか', 'Where did you buy it?']],
    see: ['de-means', 'ni-place'],
  },
  'de-means': {
    title: 'で: by means of, using',
    body: 'で after a thing says what you use to do something: "with", "by" or "in". It works for tools, ways to pay, '
        + 'transport and languages.',
    examples: [['クレジットカードで かいました', 'I bought it with a credit card'], ['にほんごで なんですか', 'What is it in Japanese?']],
    see: ['de-place'],
  },
  'ni-place': {
    title: 'に: where you are or live',
    body: 'に after a place marks where someone or something is, or where you live. It goes with verbs of being and '
        + 'staying: すんでいます (live), います / あります (be there).',
    examples: [['ちゅうおうくに すんでいます', 'I live in Chuo ward'], ['アパートに すんでいます', 'I live in an apartment']],
    see: ['de-place'],
  },
  'ni-choice': {
    title: 'に します: deciding on something',
    body: 'Noun + に します means "I\'ll have..." or "I\'ll go with...": you\'re choosing. It\'s how you order in a '
        + 'restaurant or café once you\'ve decided.',
    examples: [['カレーに します', 'I\'ll have the curry'], ['なまビールに します', 'I\'ll have a draft beer']],
  },
  'wo': {
    title: 'を: the thing acted on',
    body: 'を (said "o") marks the object: the thing the verb is done to. In speech it\'s often dropped when the meaning is '
        + 'clear, which is why the book shows (おちゃを) in brackets.',
    examples: [['おちゃを いれます', 'I\'ll make some tea']],
  },
  'ga-but': {
    title: 'が at the end: "but..."',
    body: 'が after a sentence means "but". At the start of a polite question it softens what follows, like '
        + '"Excuse me, but..." in English.',
    examples: [['しつれいですが、おいくつですか', 'Excuse me, but how old are you?']],
    see: ['shitsurei'],
  },
  'shitsurei': {
    title: 'しつれいします: excuse me (for intruding)',
    body: 'Literally "I do a rudeness". Said when you go into a room or office, when you leave one, and when you hang up '
        + 'the phone. For leaving at the end of the day, しつれいします or the past form しつれいしました.',
    examples: [['しつれいします', 'Excuse me (going in or out)'], ['しつれいですが…', 'Excuse me, but...']],
  },
  'ka': {
    title: 'か: makes a question',
    body: 'か at the end turns a sentence into a question. The word order doesn\'t change. In writing, Japanese often '
        + 'uses no question mark: か does that job.',
    examples: [['できましたか', 'Is it done? / Did you finish?'], ['あたためますか', 'Shall I warm it up?']],
  },
  'ne': {
    title: 'ね: "isn\'t it?", "hmm..."',
    body: 'ね at the end asks the listener to agree, or shows you\'re thinking it over. そうですね is "That\'s right" or '
        + '"Let me think...", depending on the tone.',
    examples: [['そうですね', 'That\'s true. / Let me think...']],
  },
  'desu': {
    title: 'です: is, am, are (polite)',
    body: 'です ends a sentence politely: "is", "am" or "are". After a noun or a な-adjective it links the two '
        + '(けっこうです "it\'s fine"). It never changes for I, you or they.',
    examples: [['だいじょうぶです', 'It\'s all right'], ['けっこうです', 'I\'m fine (no, thank you)']],
  },
  'o-prefix': {
    title: 'お: the polite prefix',
    body: 'お in front of a word makes it polite or gentle. Some words always have it (おちゃ, おねがい); others take '
        + 'it when you\'re talking about someone else, as in おいくつ (asking someone\'s age). ご does the same job, '
        + 'mostly in front of words made from Chinese (ごちゅうもん, ごりよう). In front of a verb\'s stem it makes the '
        + 'polite forms お～です and お～します (お·もち, お·つけします).',
    examples: [['おいくつですか', 'How old are you?'], ['おひさしぶりです', 'Long time no see'], ['ごちゅうもんは おきまりですか', 'Are you ready to order?']],
    see: ['form:o-desu', 'form:o-shimasu'],
  },
  'kudasai': {
    title: 'ください: please (give me)',
    body: 'Thing + ください asks for something: "..., please". After a verb\'s て form it asks someone to do something: '
        + 'タッチしてください "please touch (your card)".',
    examples: [['ウーロンちゃください', 'Oolong tea, please'], ['タッチしてください', 'Please touch (your card)']],
    see: ['form:te'],
  },
  'irasshaimase': {
    title: 'いらっしゃいませ: welcome!',
    body: 'What shop and restaurant staff call out when you come in. It\'s a very polite way of saying "come in". '
        + 'Customers don\'t reply to it: a nod is enough.',
    examples: [['いらっしゃいませ', 'Welcome (to the shop)!']],
  },
  'jin': {
    title: '～じん: a person from a country',
    body: 'Country + じん is a person from that country: にほん → にほんじん "a Japanese person". For a language, '
        + 'use ～ご instead (にほんご).',
    examples: [['イギリスじん', 'a British person'], ['にほんじん', 'a Japanese person']],
  },
  'sai': {
    title: '～さい: years old',
    body: 'Number + さい gives someone\'s age. Some numbers change sound: いっさい (1), はっさい (8), じゅっさい (10). '
        + '20 has its own word: はたち.',
    examples: [['にじゅっさい / はたち', '20 years old'], ['おいくつですか', 'How old are you?']],
  },
  'sen': {
    title: '～せん: a train or subway line',
    body: 'Name + せん is a train or subway line: なんぼくせん "the Namboku line".',
    examples: [['とうざいせん', 'the Tozai line']],
  },
  'bansen': {
    title: '～ばんせん: platform number',
    body: 'Number + ばんせん gives the platform (track) at a station. ばん is "number" and せん is "line".',
    examples: [['さんばんせん', 'platform 3']],
    see: ['sen'],
  },
  'wa': {
    title: 'は: the topic ("as for...")',
    body: 'は (written は, said "wa") marks what the sentence is about. Then you say something about it, or ask about it: '
        + 'レシートは いりますか "(As for) the receipt, do you need it?". Staff questions often start this way.',
    examples: [['トイレは どこですか', 'Where is the toilet?'], ['レシートは いりますか', 'Do you need the receipt?']],
    see: ['ga'],
  },
  'ga': {
    title: 'が: who or what does it',
    body: 'が marks who or what does the action or is in the state, especially for something you\'ve just noticed or '
        + 'that\'s new to the talk: ゆきが ふっています "snow is falling". は is for what you\'re already talking about.',
    examples: [['ゆきが ふっていますね', 'It\'s snowing, isn\'t it?'], ['ドアが しまります', 'The doors are closing']],
    see: ['wa', 'ga-but'],
  },
  'no': {
    title: 'の: of, \'s',
    body: 'の joins two nouns: the first one describes or owns the second. ゴミの ひ is "rubbish\'s day": bin day.',
    examples: [['ゴミの ひは いつですか', 'When is bin day?']],
  },
  'kara-because': {
    title: 'から after a sentence: so, because',
    body: 'から after a sentence gives the reason for what comes next: "..., so ...". After a place or time it means '
        + '"from" instead (that\'s the から card).',
    examples: [['すべりますから きを つけて ください', 'It\'s slippery, so please be careful']],
  },
  'ohayou': {
    title: 'おはようございます: good morning',
    body: 'The polite "good morning", until about 10 or 11. With friends and family, just おはよう. At many workplaces '
        + 'it\'s said when you first arrive, even late in the day.',
    examples: [['おはようございます', 'Good morning']],
  },
  'otsukaresama': {
    title: 'おつかれさまです: thanks for your work',
    body: 'Literally "you must be tired". Said to colleagues all day: as a hello at work, when someone finishes a task, '
        + 'and when leaving. After work, the past form おつかれさまでした is common.',
    examples: [['おつかれさまです', 'Thanks for your hard work / Hi (at work)']],
  },
  'ittekimasu': {
    title: 'いってきます / いってらっしゃい: going out',
    body: 'A fixed pair. The one leaving home (or the office) says いってきます "I\'ll go and come back". The one '
        + 'staying says いってらっしゃい "go, and come back", like "have a good day".',
    examples: [['いってきます', 'I\'m off'], ['いってらっしゃい', 'See you later']],
    see: ['tadaima', 'form:te'],
  },
  'tadaima': {
    title: 'ただいま / おかえりなさい: coming home',
    body: 'A fixed pair. Coming home you say ただいま "I\'m back (just now)". The one at home answers おかえりなさい '
        + '"welcome back" (casually, おかえり).',
    examples: [['ただいま', 'I\'m home'], ['おかえりなさい', 'Welcome back']],
    see: ['ittekimasu'],
  },
  'meisama': {
    title: '～めいさま: people (polite)',
    body: 'めい counts people politely, and さま makes it more polite again. Restaurant staff ask なんめいさまですか '
        + '"How many people?". You answer with the everyday counter: ひとりです, ふたりです.',
    examples: [['なんめいさまですか', 'How many people?'], ['ふたりです', 'Two (people)']],
  },
  'iki': {
    title: '～いき: bound for',
    body: 'Place + いき (also read ゆき) says where a train or bus is going, as on the departure boards.',
    examples: [['まこまないいき', 'bound for Makomanai'], ['おたるいき', 'bound for Otaru']],
  },
};

const NIHONGO_FORMS = {
  'masu': {
    title: '～ます: polite verb (now or later)',
    body: 'The polite form of a verb, used with people you don\'t know well. It covers both now and the future: '
        + 'します is "I do" or "I\'ll do". The dictionary form is shorter (する).',
    examples: [['カレーに します', 'I\'ll have the curry'], ['あたためますか', 'Shall I warm it up?']],
  },
  'masen': {
    title: '～ません: polite "not"',
    body: 'ます becomes ません for "not": わかります "understand" → わかりません "don\'t understand".',
    examples: [['わかりません', 'I don\'t understand']],
    see: ['form:masu'],
  },
  'potential': {
    title: '～えます: can do',
    body: 'The "can" form. For group 1 verbs the い sound before ます becomes え: はなします "speak" → はなせます '
        + '"can speak". Group 2 verbs add られ (たべます → たべられます); します becomes できます.',
    examples: [['えいごを はなせますか', 'Can you speak English?']],
    see: ['form:masu'],
  },
  'plain': {
    title: 'Dictionary form: the plain verb',
    body: 'The short form found in dictionaries: もえます → もえる "burn". In front of a noun, a verb describes it, '
        + 'and it\'s always in the plain form: もえる ゴミ "rubbish that burns".',
    examples: [['もえる ゴミ', 'burnable rubbish']],
    see: ['form:nai', 'form:masu'],
  },
  'nai': {
    title: '～ない: plain "not"',
    body: 'The plain form of "not": もえる "burns" → もえない "doesn\'t burn". Like the dictionary form, it can describe '
        + 'a noun: もえない ゴミ "rubbish that doesn\'t burn".',
    examples: [['もえない ゴミ', 'non-burnable rubbish']],
    see: ['form:plain', 'form:masen'],
  },
  'mashita': {
    title: '～ました: polite past',
    body: 'ます becomes ました for the past: かいます "buy" → かいました "bought".',
    examples: [['えきで かいました', 'I bought it at the station'], ['できましたか', 'Is it done?']],
  },
  'te-imasu': {
    title: '～ています: an ongoing state or action',
    body: 'The て form + います describes something going on, or a state that continues. すみます "come to live" → '
        + 'すんでいます "live (now)".',
    examples: [['さっぽろに すんでいます', 'I live in Sapporo']],
    see: ['form:te'],
  },
  'te': {
    title: 'て form: joins things on',
    body: 'The て form links a verb to what comes next. With ください it makes a polite request: '
        + 'タッチして + ください "please touch".',
    examples: [['タッチしてください', 'Please touch (your card)']],
    see: ['kudasai'],
  },
  'o-desu': {
    title: 'お～です: honorific (what the customer does)',
    body: 'お + verb stem + です is a very polite way to talk about what someone else (usually a customer) does. '
        + 'おめしあがりですか is "Will you be eating?", from めしあがります, the honorific "eat".',
    examples: [['こちらで おめしあがりですか', 'Will you be eating here?']],
    see: ['o-prefix'],
  },
  'o-shimasu': {
    title: 'お～します: humble (what the staff do for you)',
    body: 'お + verb stem + します is a humble way to offer to do something for someone. おつけしますか is '
        + '"Shall I add it (for you)?", from つけます "attach, add".',
    examples: [['おつけしますか', 'Shall I add it for you?']],
    see: ['o-prefix'],
  },
};
