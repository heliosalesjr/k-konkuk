/* The vocabulary of the back-to-the-start review class: 어휘1 장소 · 위치 · 어휘2 동사 ·
   형용사, plus the three 쓰기/말하기 model texts the class was built around.

   Every verb and adjective carries its `stem` and its `now` (the -요 form), because the
   two things this page has to teach both need them: the present tense, and -고, which
   is glued onto the stem and never changes shape.                                      */

export const PLACES = [
  { kr: '공원', en: 'park', icon: '🌳', group: 'town', does: '산책해요' },
  { kr: '도서관', en: 'library', icon: '📚', group: 'town', does: '책을 읽어요' },
  { kr: '병원', en: 'hospital', icon: '🏥', group: 'town', does: '의사 선생님을 만나요' },
  { kr: '학교', en: 'school', icon: '🏫', group: 'town', does: '한국어를 배워요' },
  { kr: '약국', en: 'pharmacy', icon: '💊', group: 'town', does: '약을 사요' },
  { kr: '집', en: 'home', icon: '🏠', group: 'town', does: '쉬어요' },
  { kr: '백화점', en: 'department store', icon: '🏬', group: 'town', does: '옷을 사요' },
  { kr: '회사', en: 'company, office', icon: '🏢', group: 'town', does: '일해요' },
  { kr: '커피숍', en: 'coffee shop', icon: '☕', group: 'mall', does: '커피를 마셔요' },
  { kr: '화장실', en: 'restroom', icon: '🚻', group: 'mall' },
  { kr: '영화관', en: 'cinema (also 극장)', icon: '🎬', group: 'mall', does: '영화를 봐요' },
  { kr: '서점', en: 'bookstore', icon: '📖', group: 'mall', does: '책을 사요' },
  { kr: '가게', en: 'shop', icon: '🛍️', group: 'mall', does: '물을 사요' },
  { kr: '마트', en: 'supermarket', icon: '🛒', group: 'mall', does: '바나나를 사요' },
  { kr: '식당', en: 'restaurant', icon: '🍚', group: 'mall', does: '밥을 먹어요' },
  { kr: '편의점', en: 'convenience store', icon: '🏪', group: 'mall', does: '김밥을 사요' },
]

export const LOCS = [
  { kr: '위', en: 'on, above', icon: '⬆️', ex: '책상 위에', exEn: 'on the desk' },
  { kr: '아래', en: 'under, below', icon: '⬇️', ex: '책상 아래에', exEn: 'under the desk' },
  { kr: '앞', en: 'in front of', icon: '◀️', ex: '학교 앞에', exEn: 'in front of the school' },
  { kr: '뒤', en: 'behind', icon: '▶️', ex: '제 뒤에', exEn: 'behind me' },
  { kr: '옆', en: 'next to', icon: '↔️', ex: '커피숍 옆에', exEn: 'next to the coffee shop' },
  { kr: '안', en: 'inside', icon: '📦', ex: '방 안에', exEn: 'inside the room' },
  { kr: '밖', en: 'outside', icon: '🚪', ex: '교실 밖에', exEn: 'outside the classroom' },
]

// Things and places for the "A가 B 위에 있어요" machine — straight out of 연습 1 on p.131.
export const THINGS = ['시계', '핸드폰', '노트북', '옷', '거울', '이불']
export const SPOTS = ['침대', '책상', '방', '냉장고', '옷장', '교실']

/* ── 어휘2 · 동사 ─────────────────────────────────────────────────────────────
   `now` is the -요 form; `rule` says which of the three present-tense rules made it. */
export const VERBS = [
  { kr: '가르치다', stem: '가르치', now: '가르쳐요', en: 'to teach', rule: 'eo', ex: '선생님이 한국어를 가르쳐요.' },
  { kr: '배우다', stem: '배우', now: '배워요', en: 'to learn', rule: 'eo', ex: '저는 학교에서 한국어를 배워요.' },
  { kr: '읽다', stem: '읽', now: '읽어요', en: 'to read', rule: 'eo', ex: '도서관에서 책을 읽어요.' },
  { kr: '보다', stem: '보', now: '봐요', en: 'to look, to watch', rule: 'a', ex: '가끔 영화를 봐요.' },
  { kr: '쓰다', stem: '쓰', now: '써요', en: 'to write', rule: 'eu', ex: '친구한테 편지를 써요.' },
  { kr: '마시다', stem: '마시', now: '마셔요', en: 'to drink', rule: 'eo', ex: '커피숍에서 커피를 마셔요.' },
  { kr: '말하다', stem: '말하', now: '말해요', en: 'to speak', rule: 'hada', ex: '한국어로 말해요.' },
  { kr: '공부하다', stem: '공부하', now: '공부해요', en: 'to study', rule: 'hada', ex: '도서관에서 공부해요.' },
  { kr: '듣다', stem: '듣', now: '들어요', en: 'to listen', rule: 'irr', ex: '음악을 들어요.' },
  { kr: '자다', stem: '자', now: '자요', en: 'to sleep', rule: 'a', ex: '집에서 자요.' },
  { kr: '만나다', stem: '만나', now: '만나요', en: 'to meet', rule: 'a', ex: '학교 앞에서 친구를 만나요.' },
  { kr: '놀다', stem: '놀', now: '놀아요', en: 'to play, to hang out', rule: 'a', ex: '주말에 친구하고 놀아요.' },
  { kr: '사다', stem: '사', now: '사요', en: 'to buy', rule: 'a', ex: '마트에서 바나나를 사요.' },
  { kr: '일하다', stem: '일하', now: '일해요', en: 'to work', rule: 'hada', ex: '회사에서 일해요.' },
  { kr: '먹다', stem: '먹', now: '먹어요', en: 'to eat', rule: 'eo', ex: '식당에서 밥을 먹어요.' },
  { kr: '기다리다', stem: '기다리', now: '기다려요', en: 'to wait', rule: 'eo', ex: '커피숍에서 친구를 기다려요.' },
  { kr: '쉬다', stem: '쉬', now: '쉬어요', en: 'to rest', rule: 'eo', ex: '집에서 쉬어요.' },
]

// 어휘2 again, the second page: a noun + 하다. The noun can keep its 을/를 or lose it.
export const HADA = [
  { kr: '게임(을) 하다', stem: '게임을 하', now: '게임을 해요', short: '게임해요', noun: '게임', en: 'to play a game' },
  { kr: '샤워(를) 하다', stem: '샤워를 하', now: '샤워를 해요', short: '샤워해요', noun: '샤워', en: 'to take a shower' },
  { kr: '숙제(를) 하다', stem: '숙제를 하', now: '숙제를 해요', short: '숙제해요', noun: '숙제', en: 'to do homework' },
  { kr: '청소(를) 하다', stem: '청소를 하', now: '청소를 해요', short: '청소해요', noun: '청소', en: 'to clean' },
  { kr: '빨래(를) 하다', stem: '빨래를 하', now: '빨래를 해요', short: '빨래해요', noun: '빨래', en: 'to do laundry' },
  { kr: '요리(를) 하다', stem: '요리를 하', now: '요리를 해요', short: '요리해요', noun: '요리', en: 'to cook' },
  { kr: '아르바이트(를) 하다', stem: '아르바이트를 하', now: '아르바이트를 해요', short: '아르바이트해요', noun: '아르바이트', en: 'to work part-time' },
  { kr: '운동(을) 하다', stem: '운동을 하', now: '운동을 해요', short: '운동해요', noun: '운동', en: 'to exercise' },
  { kr: '데이트(를) 하다', stem: '데이트를 하', now: '데이트를 해요', short: '데이트해요', noun: '데이트', en: 'to go on a date' },
  { kr: '쇼핑(을) 하다', stem: '쇼핑을 하', now: '쇼핑을 해요', short: '쇼핑해요', noun: '쇼핑', en: 'to go shopping' },
  { kr: '산책(을) 하다', stem: '산책을 하', now: '산책을 해요', short: '산책해요', noun: '산책', en: 'to take a walk' },
  { kr: '파티(를) 하다', stem: '파티를 하', now: '파티를 해요', short: '파티해요', noun: '파티', en: 'to have a party' },
]

/* ── 형용사 ──────────────────────────────────────────────────────────────── */
export const ADJS = [
  { kr: '크다', stem: '크', now: '커요', en: 'big', rule: 'eu', about: 'place', ex: '공원이 커요.' },
  { kr: '작다', stem: '작', now: '작아요', en: 'small', rule: 'a', about: 'place', ex: '방이 작아요.' },
  { kr: '많다', stem: '많', now: '많아요', en: 'many, a lot', rule: 'a', about: 'place', ex: '사람이 많아요.' },
  { kr: '적다', stem: '적', now: '적어요', en: 'few', rule: 'eo', about: 'place', ex: '사람이 적어요.' },
  { kr: '조용하다', stem: '조용하', now: '조용해요', en: 'quiet', rule: 'hada', about: 'place', ex: '도서관이 조용해요.' },
  { kr: '깨끗하다', stem: '깨끗하', now: '깨끗해요', en: 'clean', rule: 'hada', about: 'place', ex: '교실이 깨끗해요.' },
  { kr: '좋다', stem: '좋', now: '좋아요', en: 'good, nice', rule: 'a', about: 'place', ex: '공원이 좋아요.' },
  { kr: '예쁘다', stem: '예쁘', now: '예뻐요', en: 'pretty', rule: 'eu', about: 'both', ex: '공원이 예뻐요.' },
  { kr: '아프다', stem: '아프', now: '아파요', en: 'to be sick, to hurt', rule: 'eu', about: 'person', ex: '머리가 아파요.' },
  { kr: '바쁘다', stem: '바쁘', now: '바빠요', en: 'busy', rule: 'eu', about: 'person', ex: '저는 오늘 바빠요.' },
  { kr: '슬프다', stem: '슬프', now: '슬퍼요', en: 'sad', rule: 'eu', about: 'person', ex: '친구가 슬퍼요.' },
  { kr: '키가 크다', stem: '키가 크', now: '키가 커요', en: 'tall', rule: 'eu', about: 'person', ex: '제 친구가 키가 커요.' },
  { kr: '배가 고프다', stem: '배가 고프', now: '배가 고파요', en: 'hungry', rule: 'eu', about: 'person', ex: '저는 배가 고파요.' },
]

export const RULES = {
  a: { label: 'ㅏ · ㅗ → -아요', tone: 'bg-rose-100 text-rose-900 ring-rose-200' },
  eo: { label: '다른 모음 → -어요', tone: 'bg-sky-100 text-sky-900 ring-sky-200' },
  hada: { label: '하다 → 해요', tone: 'bg-violet-100 text-violet-900 ring-violet-200' },
  eu: { label: 'ㅡ 탈락', tone: 'bg-amber-100 text-amber-900 ring-amber-200' },
  irr: { label: 'ㄷ 불규칙', tone: 'bg-emerald-100 text-emerald-900 ring-emerald-200' },
}

/* ── how often ───────────────────────────────────────────────────────────── */
export const OFTEN = [
  { kr: '매일', en: 'every day', pct: 100 },
  { kr: '자주', en: 'often', pct: 75 },
  { kr: '보통', en: 'usually', pct: 65 },
  { kr: '가끔', en: 'sometimes', pct: 35 },
  { kr: '안', en: 'not (never does it)', pct: 0 },
]

export const WITH_WHOM = [
  { kr: '혼자', en: 'alone' },
  { kr: '친구하고 같이', en: 'with a friend' },
  { kr: '친구들하고 같이', en: 'with friends' },
  { kr: '가족하고 같이', en: 'with family' },
]

/* ── the three model texts from the handouts ─────────────────────────────── */
export const TEXTS = [
  {
    id: 'park',
    tag: '쓰기1 · p.175',
    kr: '한강 공원',
    en: 'A place near school you often go to',
    ask: ['어디에 자주 가요?', '거기가 어때요?', '거기에서 뭐 해요?'],
    lines: [
      { kr: '저는 한강 공원에 자주 가요.', en: 'I often go to Hangang Park.', hits: ['에', '자주'], why: '어디에 가요? → the place takes 에, because it is where you GO.' },
      { kr: '거기에 사람이 많이 있어요.', en: 'There are a lot of people there.', hits: ['에', '이', '많이'], why: '거기에 … 있어요 — 에 again, because 있다 is about being somewhere. 많이 is the adverb "a lot", not the adjective 많아요.' },
      { kr: '공원이 크고 예뻐요.', en: 'The park is big and pretty.', hits: ['고'], why: 'TWO adjectives in one sentence → stem + 고. 크다 → 크고. The second one takes the ending: 예뻐요.' },
      { kr: '그리고 좋아요.', en: 'And it is nice.', hits: ['그리고'], why: '그리고 starts a NEW sentence. Inside a sentence you would have written 크고 예쁘고 좋아요.' },
      { kr: '저는 거기에서 산책하고 운동해요.', en: 'I take a walk and exercise there.', hits: ['에서', '고'], why: '거기에서 — an ACTION happens there, so 에서, not 에. Two verbs → 산책하 + 고.' },
      { kr: '그리고 가끔 거기에서 친구들하고 같이 치킨을 먹어요.', en: 'And sometimes I eat fried chicken there with friends.', hits: ['그리고', '가끔', '에서', '하고 같이', '을'], why: 'Here 하고 joins a PERSON, not a verb: 친구들하고 같이 = "together with friends".' },
    ],
  },
  {
    id: 'often',
    tag: '쓰기1 · 매일 · 자주 · 가끔',
    kr: '매일 · 자주 · 가끔',
    en: 'What you usually do, who with, how often',
    ask: ['무엇을 해요?', '누구하고 같이 해요?', '무엇을 안 해요?'],
    lines: [
      { kr: '저는 매일 책을 읽어요.', en: 'I read a book every day.', hits: ['매일', '을'], why: 'Order: 저는 → how often → object → verb. The verb is always last.' },
      { kr: '보통 혼자 책을 읽어요.', en: 'I usually read alone.', hits: ['보통', '혼자'], why: '혼자 "alone" needs no particle at all.' },
      { kr: '그리고 자주 쇼핑을 해요.', en: 'And I often go shopping.', hits: ['그리고', '자주', '을'], why: '쇼핑을 해요 and 쇼핑해요 are both correct — the 을 is optional in 하다 verbs.' },
      { kr: '친구하고 같이 해요.', en: 'I do it with a friend.', hits: ['하고 같이'], why: 'N하고 같이 = with N. 와/과 and (이)랑 do the same job.' },
      { kr: '저는 가끔 영화를 봐요. 혼자 봐요.', en: 'I sometimes watch a film. I watch alone.', hits: ['가끔', '를', '혼자'], why: '보다 → 봐요: the stem vowel is ㅗ, so -아요, and 보아요 contracts to 봐요.' },
      { kr: '그런데 저는 게임을 안 해요.', en: 'But I do not play games.', hits: ['그런데', '안'], why: '그런데 = "but" at the start of a new sentence. 안 goes right before 해요 — never 안 게임해요.' },
      { kr: '게임을 안 좋아해요.', en: 'I do not like games.', hits: ['안'], why: 'Same rule with 좋아하다: 안 좋아해요.' },
    ],
  },
  {
    id: 'places',
    tag: '말하기2 · p.171',
    kr: '도서관 · 마트 · 약국',
    en: 'Three places, and what you do in each',
    ask: ['어디에 자주 가요?', '거기에서 뭐 해요?'],
    lines: [
      { kr: '저는 도서관에 자주 가요.', en: 'I often go to the library.', hits: ['에', '자주'], why: '가다 → 에. This is the sentence you start every paragraph with.' },
      { kr: '도서관에서 책을 읽어요. 그리고 공부해요.', en: 'I read books at the library. And I study.', hits: ['에서', '을', '그리고'], why: 'Same place, but now something HAPPENS there → 에서. One sentence version: 책을 읽고 공부해요.' },
      { kr: '저는 마트에도 자주 가요.', en: 'I often go to the supermarket too.', hits: ['에도'], why: '에 + 도 = 에도, "there as well". This is how you add the second place without repeating yourself.' },
      { kr: '마트에서 바나나를 사요.', en: 'I buy bananas at the supermarket.', hits: ['에서', '를'], why: '바나나 ends in a vowel → 를.' },
      { kr: '저는 약국에도 자주 가요. 약국에서 약을 사요.', en: 'I also often go to the pharmacy. I buy medicine at the pharmacy.', hits: ['에도', '에서', '을'], why: 'The pattern repeats: 에도 to introduce the place, 에서 to say what you do there.' },
    ],
  },
]
