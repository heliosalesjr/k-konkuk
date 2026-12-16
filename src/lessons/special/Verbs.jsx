import { useState } from 'react'
import { Callout, Card, H3, Line, Section, Speak } from '../../components/ui'
import { Hidden } from '../drills'
import { HADA, RULES, VERBS } from './data'

export default function Verbs() {
  const [test, setTest] = useState(false)

  return (
    <Section id="verbs" icon="🏃" kr="동사" title="The verbs — plain ones and 하다 ones" tone="sky" tag="어휘1 p.142–143 · 어휘2 p.150–151">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <H3 sub="Dictionary form on the left, the form you actually speak on the right. Hide the right column to test yourself.">
            동사 1 · the seventeen
          </H3>
          <button
            type="button"
            onClick={() => setTest(!test)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-extrabold shadow-sm transition ${test ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 hover:bg-yellow-100'}`}
          >
            {test ? '👀 show answers' : '🙈 hide answers'}
          </button>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {VERBS.map((v) => (
            <div key={v.kr} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
              <div className="flex items-center gap-2">
                <Speak text={v.now} />
                <div className="min-w-0 flex-1">
                  <p className="font-kr text-2xl leading-tight text-slate-900">{v.kr}</p>
                  <p className="text-xs font-bold text-slate-500">{v.en}</p>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ring-1 ${RULES[v.rule].tone}`}>{RULES[v.rule].label}</span>
                <span className="min-w-0 flex-1 text-right">
                  {test ? <Hidden text={v.now} cls="bg-emerald-100 text-emerald-900 text-xl" /> : <span className="font-kr text-xl text-emerald-800">{v.now}</span>}
                </span>
              </div>
              <p className="mt-1.5 font-kr text-base leading-snug text-slate-600">{v.ex}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H3 sub="A noun + 하다. The noun keeps its own meaning, 하다 does the conjugating — and 하다 is always 해요.">동사 2 · 하다 동사</H3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {HADA.map((h) => (
            <div key={h.kr} className="rounded-2xl bg-gradient-to-br from-violet-50 to-fuchsia-50 p-3 shadow-sm ring-1 ring-violet-100">
              <div className="flex items-center gap-2">
                <Speak text={h.short} />
                <div className="min-w-0">
                  <p className="font-kr text-xl leading-tight text-slate-900">{h.kr}</p>
                  <p className="text-xs font-bold text-slate-500">{h.en}</p>
                </div>
              </div>
              <p className="mt-1.5 font-kr text-lg text-violet-900">
                {h.now} <span className="text-slate-400">=</span> {h.short}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Callout kind="tip" title="Both halves of the slash are correct">
            <p>
              <span className="font-kr text-lg">요리해요</span> and <span className="font-kr text-lg">요리를 해요</span> mean exactly the same thing. The
              book writes 요리(를) 하다 to show that the 를 is optional. Keep it when you want to stress the noun, drop it when you are speaking fast.
            </p>
          </Callout>
        </div>
      </Card>

      <Card>
        <H3 sub="This is the one your own handwriting in the margin was about — and it is the single most common mistake with 하다 verbs.">
          🚫 안 · saying you do NOT do it
        </H3>
        <div className="rounded-3xl bg-slate-900 p-5 text-center">
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400">안 goes right before the verb</p>
          <p className="mt-2 font-kr text-4xl text-white sm:text-5xl">
            게임을 <span className="rounded-xl bg-rose-500 px-2">안</span> 해요
          </p>
          <p className="mt-2 font-kr text-2xl text-slate-500 line-through decoration-rose-400 decoration-2">안 게임해요</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl bg-emerald-50 p-4 ring-2 ring-emerald-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">plain verbs — easy</p>
            <Line kr="저는 영화를 안 봐요." en="I do not watch films." />
            <Line kr="커피를 안 마셔요." en="I do not drink coffee." />
          </div>
          <div className="space-y-2 rounded-3xl bg-rose-50 p-4 ring-2 ring-rose-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-rose-700">하다 verbs — split them</p>
            <Line kr="저는 숙제를 안 해요." en="I do not do homework." />
            <Line kr="게임을 안 좋아해요." en="I do not like games." />
          </div>
        </div>
        <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm leading-relaxed text-slate-700 ring-1 ring-amber-200">
          Why: 안 attaches to the <b>verb</b>, and in 게임하다 the verb is only 하다. So the noun steps out of the way:{' '}
          <span className="font-kr text-lg">게임 + 을 + 안 + 해요</span>. With 좋아하다 the whole word is one verb, so 안 sits in front of all of it.
        </p>
      </Card>
    </Section>
  )
}
