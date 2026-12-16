import { useState } from 'react'
import { Callout, Card, H3, Line, Section, Speak } from '../../components/ui'
import { ADJS, RULES } from './data'

const TABS = [
  { id: 'place', kr: '장소', en: 'describing a place' },
  { id: 'person', kr: '사람', en: 'describing a person' },
]

export default function Adjectives() {
  const [tab, setTab] = useState('place')
  const list = ADJS.filter((a) => a.about === tab || a.about === 'both')

  return (
    <Section id="adjectives" icon="🎨" kr="형용사" title="The adjectives, and the question they answer" tone="rose" tag="어휘2 · p.172–173">
      <Callout kind="note" title="A Korean adjective is a verb">
        <p>
          It takes the same endings, it sits in the same place (last), and it needs no 이에요 in front of it.{' '}
          <span className="font-kr text-lg">공원이 커요.</span> — not 공원이 큰이에요. That one habit is what the whole section is protecting you from.
        </p>
      </Callout>

      <Card>
        <H3 sub="The question is 어때요? — 'how is it?'. The answer is the adjective, with its -요 ending, and nothing else.">
          어때요? · how is it?
        </H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-3xl bg-slate-900 p-5">
            <Speak text="어때요?" />
            <p className="font-kr text-4xl text-white">어때요?</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-rose-50 p-5 ring-2 ring-rose-200">
            <Speak text="커요. 예뻐요." />
            <p className="font-kr text-4xl text-slate-900">커요. / 예뻐요.</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-1.5 font-kr text-lg shadow-sm transition ${tab === t.id ? 'bg-rose-600 text-white' : 'bg-white text-slate-700 hover:bg-yellow-100'}`}
            >
              {t.kr} <span className="font-sans text-xs font-bold opacity-75">{t.en}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <div key={a.kr} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
              <div className="flex items-center gap-2">
                <Speak text={a.now} />
                <div className="min-w-0 flex-1">
                  <p className="font-kr text-2xl leading-tight text-slate-900">{a.kr}</p>
                  <p className="text-xs font-bold text-slate-500">{a.en}</p>
                </div>
                <p className="font-kr text-xl text-rose-700">{a.now}</p>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <p className="font-kr text-base text-slate-600">{a.ex}</p>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ring-1 ${RULES[a.rule].tone}`}>{RULES[a.rule].label}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H3 sub="Two of them are not one word but a small sentence — and the subject is not the person.">⭐ 키가 크다 · 배가 고프다</H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-amber-50 p-4 ring-2 ring-amber-200">
            <p className="font-kr text-3xl text-slate-900">키가 커요</p>
            <p className="text-sm font-bold text-slate-600">= the height is big → tall</p>
            <p className="mt-2 font-kr text-xl text-slate-800">제 친구가 키가 커요.</p>
            <p className="text-xs font-semibold text-slate-500">My friend is tall.</p>
          </div>
          <div className="rounded-3xl bg-amber-50 p-4 ring-2 ring-amber-200">
            <p className="font-kr text-3xl text-slate-900">배가 고파요</p>
            <p className="text-sm font-bold text-slate-600">= the belly is empty → hungry</p>
            <p className="mt-2 font-kr text-xl text-slate-800">저는 배가 고파요.</p>
            <p className="text-xs font-semibold text-slate-500">I am hungry.</p>
          </div>
        </div>
        <div className="mt-3">
          <Callout kind="warn" title="Keep the 가">
            <p>
              The 가 is part of the expression — <span className="font-kr text-lg">키 커요</span> and{' '}
              <span className="font-kr text-lg">배 고파요</span> sound wrong in a written exercise. Same shape as 머리가 아파요 "I have a headache".
            </p>
          </Callout>
        </div>
      </Card>

      <Card>
        <H3 sub="많다 is an adjective, 많이 is an adverb. The 쓰기 text uses the adverb, and this is the trap.">많다 vs 많이</H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl bg-sky-50 p-4 ring-2 ring-sky-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-sky-700">많다 — the adjective, ends the sentence</p>
            <Line kr="사람이 많아요." en="There are many people." />
          </div>
          <div className="space-y-2 rounded-3xl bg-emerald-50 p-4 ring-2 ring-emerald-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">많이 — the adverb, goes before a verb</p>
            <Line kr="사람이 많이 있어요." en="There are a lot of people." />
            <Line kr="밥을 많이 먹어요." en="I eat a lot." />
          </div>
        </div>
      </Card>
    </Section>
  )
}
