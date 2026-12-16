import { useState } from 'react'
import { Callout, Card, H3, Line, Section, Speak } from '../../components/ui'
import { ErrorSpot } from '../drills'

/* The heart of the review class: how do you put two things into ONE sentence?
   The answer depends on what the two things are — and that is the whole table. */

const TABLE = [
  {
    id: 'noun',
    what: '명사 + 명사',
    en: 'two nouns',
    use: '하고',
    alt: '와 / 과 · (이)랑',
    ex: '빵하고 우유를 사요.',
    exEn: 'I buy bread and milk.',
    tone: 'bg-emerald-50 ring-emerald-200 text-emerald-900',
  },
  {
    id: 'adj',
    what: '형용사 + 형용사',
    en: 'two adjectives',
    use: '-고',
    alt: 'attach to the stem',
    ex: '공원이 크고 예뻐요.',
    exEn: 'The park is big and pretty.',
    tone: 'bg-rose-50 ring-rose-200 text-rose-900',
  },
  {
    id: 'verb',
    what: '동사 + 동사',
    en: 'two verbs',
    use: '-고',
    alt: 'attach to the stem',
    ex: '책을 읽고 공부해요.',
    exEn: 'I read a book and study.',
    tone: 'bg-sky-50 ring-sky-200 text-sky-900',
  },
  {
    id: 'sent',
    what: '문장. 문장.',
    en: 'two full sentences',
    use: '그리고',
    alt: '그런데 · 하지만 for "but"',
    ex: '운동해요. 그리고 치킨을 먹어요.',
    exEn: 'I exercise. And I eat fried chicken.',
    tone: 'bg-violet-50 ring-violet-200 text-violet-900',
  },
]

const ADJ_POOL = [
  { kr: '크다', stem: '크', now: '커요', en: 'big' },
  { kr: '예쁘다', stem: '예쁘', now: '예뻐요', en: 'pretty' },
  { kr: '좋다', stem: '좋', now: '좋아요', en: 'nice' },
  { kr: '조용하다', stem: '조용하', now: '조용해요', en: 'quiet' },
  { kr: '깨끗하다', stem: '깨끗하', now: '깨끗해요', en: 'clean' },
  { kr: '작다', stem: '작', now: '작아요', en: 'small' },
]

const VERB_POOL = [
  { kr: '읽다', stem: '읽', now: '읽어요', obj: '책을', en: 'read a book' },
  { kr: '공부하다', stem: '공부하', now: '공부해요', obj: '', en: 'study' },
  { kr: '산책하다', stem: '산책하', now: '산책해요', obj: '', en: 'take a walk' },
  { kr: '운동하다', stem: '운동하', now: '운동해요', obj: '', en: 'exercise' },
  { kr: '마시다', stem: '마시', now: '마셔요', obj: '커피를', en: 'drink coffee' },
  { kr: '먹다', stem: '먹', now: '먹어요', obj: '밥을', en: 'eat a meal' },
  { kr: '보다', stem: '보', now: '봐요', obj: '영화를', en: 'watch a film' },
]

const MODES = {
  adj: { label: '형용사', en: 'adjectives', pool: ADJ_POOL, subject: '공원이', tone: 'bg-rose-600' },
  verb: { label: '동사', en: 'verbs', pool: VERB_POOL, subject: '저는', tone: 'bg-sky-600' },
}

// Pick two words, watch -고 do its one and only job.
function Joiner() {
  const [mode, setMode] = useState('adj')
  const [a, setA] = useState(0)
  const [b, setB] = useState(1)
  const m = MODES[mode]
  const first = m.pool[a % m.pool.length]
  const second = m.pool[b % m.pool.length]
  const left = [first.obj, `${first.stem}고`].filter(Boolean).join(' ')
  const right = [second.obj, second.now].filter(Boolean).join(' ')
  const sentence = `${m.subject} ${left} ${right}.`

  const Pool = ({ value, onPick, label }) => (
    <div>
      <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-400">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {m.pool.map((w, i) => (
          <button
            key={w.kr}
            type="button"
            onClick={() => onPick(i)}
            className={`rounded-xl px-3 py-1.5 font-kr text-lg shadow-sm transition active:scale-95 ${
              value % m.pool.length === i ? `${m.tone} text-white` : 'bg-white text-slate-700 hover:bg-yellow-100'
            }`}
          >
            {w.kr}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {Object.entries(MODES).map(([id, x]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setMode(id)
              setA(0)
              setB(1)
            }}
            className={`rounded-full px-4 py-1.5 font-kr text-lg shadow-sm transition ${mode === id ? `${x.tone} text-white` : 'bg-white text-slate-700 hover:bg-yellow-100'}`}
          >
            {x.label} <span className="font-sans text-xs font-bold opacity-75">{x.en}</span>
          </button>
        ))}
      </div>

      <Pool value={a} onPick={setA} label="첫 번째 · the first one, it gets -고" />
      <Pool value={b} onPick={setB} label="두 번째 · the second one, it gets the ending" />

      <div className="animate-pop rounded-3xl bg-gradient-to-br from-amber-50 to-yellow-50 p-5 ring-2 ring-amber-200">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Speak text={sentence} />
          <p className="font-kr text-3xl leading-snug text-slate-900 sm:text-4xl">
            {m.subject} {first.obj && `${first.obj} `}
            <span className="text-slate-900">{first.stem}</span>
            <span className="rounded-lg bg-amber-300 px-1">고</span> {second.obj && `${second.obj} `}
            <span className="rounded-lg bg-emerald-200 px-1">{second.now}</span>.
          </p>
        </div>
        <div className="mt-3 grid gap-2 text-center text-sm font-semibold text-slate-600 sm:grid-cols-2">
          <p>
            <span className="font-kr text-lg text-slate-900">{first.kr}</span> → cut 다 → <span className="font-kr text-lg">{first.stem}</span> → +{' '}
            <span className="font-kr text-lg text-amber-800">고</span>
          </p>
          <p>
            <span className="font-kr text-lg text-slate-900">{second.kr}</span> → the real ending →{' '}
            <span className="font-kr text-lg text-emerald-800">{second.now}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

const MISTAKES = [
  {
    n: 1,
    bad: '공원이 커요고 예뻐요.',
    good: '공원이 크고 예뻐요.',
    span: '커요고',
    en: 'The park is big and pretty.',
    why: '-고 goes on the STEM (크), never on the finished -요 form. Cut 다 off 크다, then add 고.',
  },
  {
    n: 2,
    bad: '저는 책을 읽어요 그리고 공부해요.',
    good: '저는 책을 읽고 공부해요.',
    span: '읽어요 그리고',
    en: 'I read a book and study.',
    why: '그리고 starts a new sentence. Inside one sentence you need -고. Both of these are fine as two sentences: 책을 읽어요. 그리고 공부해요.',
  },
  {
    n: 3,
    bad: '저는 크고 예쁘고 공원에 가요.',
    good: '저는 크고 예쁜 공원에 가요.',
    span: '예쁘고',
    en: 'I go to the big, pretty park.',
    why: 'In front of a NOUN an adjective changes shape (예쁜), it does not take -고 … 고. -고 only chains predicates at the end of the sentence.',
  },
  {
    n: 4,
    bad: '저는 친구고 같이 영화를 봐요.',
    good: '저는 친구하고 같이 영화를 봐요.',
    span: '친구고',
    en: 'I watch a film with a friend.',
    why: '친구 is a noun, and nouns are joined with 하고 (or 와/과, (이)랑). -고 is only for verbs and adjectives.',
  },
  {
    n: 5,
    bad: '저는 매일 운동하고. 그리고 책을 읽어요.',
    good: '저는 매일 운동해요. 그리고 책을 읽어요.',
    span: '운동하고.',
    en: 'I exercise every day. And I read books.',
    why: 'A sentence cannot END in -고. If the next word is 그리고, the first sentence must be finished properly: 운동해요.',
  },
]

export default function Join() {
  return (
    <Section id="join" icon="🔗" kr="연결" title="-고 · 그리고 · 그런데 · 하고" tone="orange" tag="joining verbs and adjectives">
      <Callout kind="rule" title="Ask one question first: what am I joining?">
        <p>
          Korean does not have one word for "and". It has one for <b>nouns</b>, one for <b>predicates inside a sentence</b>, and one for{' '}
          <b>whole sentences</b>. Pick the wrong one and the sentence stops being grammatical, not just clumsy.
        </p>
      </Callout>

      <Card>
        <H3 sub="Four rows. Everything else on this page is just these four, practised.">무엇을 연결해요? · the decision table</H3>
        <div className="grid gap-2 sm:grid-cols-2">
          {TABLE.map((t) => (
            <div key={t.id} className={`rounded-3xl p-4 ring-2 ${t.tone}`}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-kr text-2xl">{t.what}</p>
                <p className="font-kr text-3xl font-bold">{t.use}</p>
              </div>
              <p className="text-xs font-extrabold uppercase tracking-wide opacity-70">{t.en}</p>
              <p className="mt-1 text-xs font-bold opacity-70">{t.alt}</p>
              <p className="mt-2 font-kr text-xl text-slate-900">{t.ex}</p>
              <p className="text-xs font-semibold text-slate-500">{t.exEn}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H3 sub="The best news in this lesson: -고 has no 받침 rule, no vowel rule, no irregular forms. Cut 다, add 고.">⭐ -고 · the easy one</H3>
        <div className="rounded-3xl bg-slate-900 p-5 text-center">
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400">stem + 고. that is all. it never changes.</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-kr text-2xl text-white sm:text-3xl">
            <span>크다 → 크고</span>
            <span>읽다 → 읽고</span>
            <span>좋다 → 좋고</span>
            <span>하다 → 하고</span>
            <span>먹다 → 먹고</span>
            <span>예쁘다 → 예쁘고</span>
          </div>
          <p className="mt-3 text-sm font-bold text-slate-400">
            Compare with the present tense, where 크다 becomes 커요 and 읽다 becomes 읽어요. Before -고, nothing happens to the stem at all.
          </p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl bg-rose-50 p-4 ring-2 ring-rose-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-rose-700">with adjectives: "and"</p>
            <Line kr="공원이 크고 예뻐요." en="The park is big and pretty." />
            <Line kr="도서관이 조용하고 깨끗해요." en="The library is quiet and clean." />
            <Line kr="제 방이 작고 조용해요." en="My room is small and quiet." />
          </div>
          <div className="space-y-2 rounded-3xl bg-sky-50 p-4 ring-2 ring-sky-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-sky-700">with verbs: "and then"</p>
            <Line kr="저는 거기에서 산책하고 운동해요." en="I take a walk and exercise there." />
            <Line kr="밥을 먹고 커피를 마셔요." en="I eat and then drink coffee." />
            <Line kr="도서관에서 책을 읽고 공부해요." en="I read and study at the library." />
          </div>
        </div>
        <div className="mt-3">
          <Callout kind="tip" title="Only the LAST word carries the tense">
            <p>
              <span className="font-kr text-lg">크고 예뻐요</span> — the 요 is on 예쁘다 only. That is why -고 looks so bare: the ending is coming later,
              at the end of the sentence.
            </p>
          </Callout>
        </div>
      </Card>

      <Card>
        <H3 sub="Three of them, and you already used all three in the 쓰기 text. They come at the START of a new sentence, with a full stop in front.">
          그리고 · 그런데 · 그래서
        </H3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl bg-emerald-50 p-4 ring-2 ring-emerald-200">
            <p className="font-kr text-3xl text-emerald-900">그리고</p>
            <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">and, in addition</p>
            <p className="mt-2 font-kr text-lg text-slate-900">공원이 커요. 그리고 좋아요.</p>
            <p className="text-xs font-semibold text-slate-500">It is big. And it is nice.</p>
          </div>
          <div className="rounded-3xl bg-rose-50 p-4 ring-2 ring-rose-200">
            <p className="font-kr text-3xl text-rose-900">그런데</p>
            <p className="text-xs font-extrabold uppercase tracking-wide text-rose-700">but, however</p>
            <p className="mt-2 font-kr text-lg text-slate-900">그런데 저는 게임을 안 해요.</p>
            <p className="text-xs font-semibold text-slate-500">But I do not play games.</p>
          </div>
          <div className="rounded-3xl bg-amber-50 p-4 ring-2 ring-amber-200">
            <p className="font-kr text-3xl text-amber-900">그래서</p>
            <p className="text-xs font-extrabold uppercase tracking-wide text-amber-700">so, that is why</p>
            <p className="mt-2 font-kr text-lg text-slate-900">공원이 좋아요. 그래서 자주 가요.</p>
            <p className="text-xs font-semibold text-slate-500">The park is nice. So I go often.</p>
          </div>
        </div>
        <div className="mt-3">
          <Callout kind="note" title="그런데 and 하지만 both mean 'but'">
            <p>
              하지만 is the flatter, more written one. 그런데 is what you say — and it is what your 쓰기 text used. Either is accepted.
            </p>
          </Callout>
        </div>
      </Card>

      <Card>
        <H3 sub="Pick the two words yourself. The box underneath shows exactly where the 고 was glued on.">🧩 연결 연습 · join them</H3>
        <Joiner />
      </Card>

      <Card>
        <H3 sub="하고 joins nouns. -고 joins predicates. They are spelled almost the same and they are not the same thing.">
          ⚠️ 하고 vs -고 · the lookalikes
        </H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl bg-emerald-50 p-4 ring-2 ring-emerald-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">하고 — a particle, glued to a NOUN</p>
            <Line kr="빵하고 우유를 사요." en="I buy bread and milk." />
            <Line kr="친구들하고 같이 치킨을 먹어요." en="I eat fried chicken with friends." />
            <p className="text-xs font-semibold text-slate-500">= 와/과, = (이)랑. 하고 같이 means "together with".</p>
          </div>
          <div className="space-y-2 rounded-3xl bg-sky-50 p-4 ring-2 ring-sky-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-sky-700">-고 — an ending, glued to a STEM</p>
            <Line kr="산책하고 운동해요." en="I take a walk and exercise." />
            <p className="text-sm leading-relaxed text-slate-700">
              Here 하고 is not the particle at all: it is 산책<b>하</b>다 losing its 다 and taking 고. Same four letters, different machine.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <H3 sub="Five sentences, each with one thing wrong. Tap the part that breaks it.">❌ 고치기 · find the mistake</H3>
        <ErrorSpot items={MISTAKES} />
      </Card>
    </Section>
  )
}
