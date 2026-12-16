import { useMemo, useState } from 'react'
import { Callout, Card, H3, Line, Section, Speak } from '../../components/ui'
import { ADJS, HADA, OFTEN, RULES, VERBS, WITH_WHOM } from './data'

/* Everything on this page lives in the present tense, so the three endings are worth
   re-deriving once — on the exact words of 어휘1 and 어휘2, not on a generic list. */

const ALL = [...VERBS, ...ADJS]

const STEPS = [
  { id: 'a', kr: '-아요', when: 'the last vowel of the stem is ㅏ or ㅗ', ex: ['가다 → 가요', '보다 → 봐요', '좋다 → 좋아요', '많다 → 많아요'] },
  { id: 'eo', kr: '-어요', when: 'any other vowel', ex: ['먹다 → 먹어요', '읽다 → 읽어요', '마시다 → 마셔요', '배우다 → 배워요'] },
  { id: 'hada', kr: '해요', when: 'the verb ends in 하다', ex: ['공부하다 → 공부해요', '조용하다 → 조용해요', '쇼핑하다 → 쇼핑해요'] },
]

const CONTRACT = [
  { from: 'ㅏ + 아요', to: '아요', ex: '가다 → 가요', note: 'the ㅏ swallows the 아' },
  { from: 'ㅗ + 아요', to: '와요', ex: '보다 → 봐요', note: '오 + 아 = 와' },
  { from: 'ㅜ + 어요', to: '워요', ex: '배우다 → 배워요', note: '우 + 어 = 워' },
  { from: 'ㅣ + 어요', to: '여요', ex: '마시다 → 마셔요', note: '이 + 어 = 여' },
]

const EU = [
  { kr: '크다', now: '커요', step: '크 → ㅋ · nothing before it → 어요' },
  { kr: '쓰다', now: '써요', step: '쓰 → ㅆ · nothing before it → 어요' },
  { kr: '예쁘다', now: '예뻐요', step: '예쁘 → 예ㅃ · 예 is not ㅏ/ㅗ → 어요' },
  { kr: '슬프다', now: '슬퍼요', step: '슬프 → 슬ㅍ · 슬 is not ㅏ/ㅗ → 어요' },
  { kr: '아프다', now: '아파요', step: '아프 → 아ㅍ · 아 is ㅏ → 아요' },
  { kr: '바쁘다', now: '바빠요', step: '바쁘 → 바ㅃ · 바 is ㅏ → 아요' },
  { kr: '배가 고프다', now: '배가 고파요', step: '고프 → 고ㅍ · 고 is ㅗ → 아요' },
]

function Quiz() {
  const deck = useMemo(() => [...ALL, ...HADA.slice(0, 4)], [])
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const w = deck[i % deck.length]
  const answer = w.now

  return (
    <div className="space-y-3 text-center">
      <p className="text-xs font-extrabold uppercase tracking-wide text-slate-400">dictionary form → the form you speak</p>
      <p className="font-kr text-5xl text-slate-900 sm:text-6xl">{w.kr}</p>
      <p className="text-sm font-bold text-slate-500">{w.en}</p>
      {open ? (
        <div className="animate-pop space-y-2 rounded-3xl bg-emerald-50 p-4 ring-2 ring-emerald-200">
          <div className="flex items-center justify-center gap-3">
            <Speak text={answer} />
            <p className="font-kr text-4xl text-emerald-900">{answer}</p>
          </div>
          {w.rule && <p className="text-sm font-bold text-slate-600">{RULES[w.rule].label}</p>}
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="rounded-full bg-slate-900 px-6 py-2 font-extrabold text-white shadow transition hover:bg-slate-700">
          보여 주세요 · show
        </button>
      )}
      <div>
        <button
          type="button"
          onClick={() => {
            setOpen(false)
            setI(i + 1)
          }}
          className="rounded-full bg-violet-500 px-5 py-1.5 font-bold text-white shadow transition hover:bg-violet-600"
        >
          다음 →
        </button>
      </div>
    </div>
  )
}

export default function Present() {
  return (
    <Section id="present" icon="🕒" kr="현재형" title="-아요 · -어요 · 해요, on these words" tone="amber" tag="the only tense this class uses">
      <Callout kind="note" title="One tense, the whole class">
        <p>
          Everything on this page — the places, the verbs, the adjectives, the two 쓰기 texts — is in the present. Nothing is in the past. So the only
          question you ever have to answer is: <b>which of the three endings?</b>
        </p>
      </Callout>

      <Card>
        <H3 sub="Cut off 다. Look at the last vowel of what is left. That is the whole decision.">세 가지 규칙 · the three rules</H3>
        <div className="grid gap-3 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.id} className={`rounded-3xl p-4 ring-2 ${RULES[s.id].tone}`}>
              <p className="font-kr text-4xl">{s.kr}</p>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-wide opacity-75">{s.when}</p>
              <ul className="mt-2 space-y-0.5">
                {s.ex.map((e) => (
                  <li key={e} className="font-kr text-lg text-slate-900">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H3 sub="When the stem already ends in a vowel, the ending melts into it. Nothing is irregular here — it is just faster to say.">
          줄임 · the contractions
        </H3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {CONTRACT.map((c) => (
            <div key={c.from} className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-slate-100">
              <p className="font-kr text-lg text-slate-500">{c.from}</p>
              <p className="font-kr text-3xl text-slate-900">↓ {c.to}</p>
              <p className="mt-1 font-kr text-xl text-sky-800">{c.ex}</p>
              <p className="text-[11px] font-semibold text-slate-400">{c.note}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H3 sub="Seven of the words on this page end in 으 — and they are the ones people get wrong. The ㅡ disappears completely.">
          ⚡ ㅡ 탈락 · the 으-stems
        </H3>
        <div className="rounded-3xl bg-slate-900 p-5 text-center">
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400">drop the ㅡ, then look at the vowel BEFORE it</p>
          <p className="mt-2 font-kr text-3xl text-white sm:text-4xl">ㅏ · ㅗ → 아요 &nbsp;·&nbsp; 그 외 → 어요</p>
          <p className="mt-1 text-sm font-bold text-slate-400">nothing before it? → 어요</p>
        </div>
        <ul className="mt-3 space-y-2">
          {EU.map((e) => (
            <li key={e.kr} className="flex flex-wrap items-center gap-3 rounded-2xl bg-amber-50 p-3 ring-1 ring-amber-200">
              <Speak text={e.now} />
              <p className="font-kr text-2xl text-slate-900">{e.kr}</p>
              <span aria-hidden className="font-black text-slate-300">→</span>
              <p className="font-kr text-2xl text-amber-900">{e.now}</p>
              <p className="ml-auto text-xs font-semibold text-slate-600">{e.step}</p>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <H3 sub="One word at a time, in random order. Say the -요 form out loud before you tap.">🎯 빠른 연습 · quick drill</H3>
        <Quiz />
      </Card>

      <Card>
        <H3 sub="The 쓰기 table asks for exactly these: how often, and who with. They go between 저는 and the verb.">
          언제 · 얼마나 · 누구하고
        </H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-400">how often</p>
            <ul className="space-y-1.5">
              {OFTEN.map((o) => (
                <li key={o.kr} className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-slate-100">
                  <span className="w-20 shrink-0 font-kr text-2xl text-slate-900">{o.kr}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <span className="block h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-400" style={{ width: `${o.pct}%` }} />
                  </span>
                  <span className="w-28 shrink-0 text-right text-xs font-bold text-slate-500">{o.en}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-400">who with</p>
            <ul className="space-y-1.5">
              {WITH_WHOM.map((w) => (
                <li key={w.kr} className="rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-slate-100">
                  <p className="font-kr text-2xl text-slate-900">{w.kr}</p>
                  <p className="text-xs font-bold text-slate-500">{w.en}</p>
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-2xl bg-slate-50 p-3">
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">the word order</p>
              <p className="mt-1 font-kr text-xl leading-relaxed text-slate-900">
                저는 <span className="rounded bg-amber-200 px-1">매일</span> <span className="rounded bg-emerald-200 px-1">혼자</span> 책을 읽어요.
              </p>
              <p className="text-xs font-semibold text-slate-500">topic → how often → who with → object → verb</p>
            </div>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          <Line kr="저는 매일 운동해요." en="I exercise every day." />
          <Line kr="저는 가끔 친구하고 같이 영화를 봐요." en="I sometimes watch a film with a friend." />
        </div>
      </Card>
    </Section>
  )
}
