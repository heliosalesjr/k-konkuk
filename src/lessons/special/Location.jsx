import { useState } from 'react'
import { Callout, Card, H3, Line, Section, Speak } from '../../components/ui'
import { particleFor } from '../../lib/korean'
import { LOCS, SPOTS, THINGS } from './data'

/* The sentence the whole 위치 lesson is: A이/가  B 위에  있어요.
   Build it yourself and the particle choice stops being a rule you recite.      */
function WhereMachine() {
  const [thing, setThing] = useState('시계')
  const [spot, setSpot] = useState('침대')
  const [loc, setLoc] = useState('위')
  const mark = particleFor(thing, 'subject')
  const sentence = `${thing}${mark} ${spot} ${loc}에 있어요.`

  const Row = ({ label, items, value, onPick }) => (
    <div>
      <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-400">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <button
            key={it}
            type="button"
            onClick={() => onPick(it)}
            className={`rounded-xl px-3 py-1.5 font-kr text-lg shadow-sm transition active:scale-95 ${
              value === it ? 'bg-violet-600 text-white' : 'bg-white text-slate-700 hover:bg-yellow-100'
            }`}
          >
            {it}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-3">
      <Row label="무엇이 · the thing" items={THINGS} value={thing} onPick={setThing} />
      <Row label="어디 · the place" items={SPOTS} value={spot} onPick={setSpot} />
      <Row label="위치 · where exactly" items={LOCS.map((l) => l.kr)} value={loc} onPick={setLoc} />

      <div className="animate-pop rounded-3xl bg-gradient-to-br from-violet-50 to-fuchsia-50 p-5 ring-2 ring-violet-200">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Speak text={sentence} />
          <p className="font-kr text-3xl leading-snug text-slate-900 sm:text-4xl">
            {thing}
            <span className="rounded-lg bg-rose-200 px-1">{mark}</span> {spot}{' '}
            <span className="rounded-lg bg-amber-200 px-1">{loc}에</span> 있어요.
          </p>
        </div>
        <p className="mt-2 text-center text-sm font-semibold text-slate-600">
          {thing} takes <b className="font-kr">{mark}</b> — {mark === '이' ? '받침 O' : '받침 X'}. The place word always ends in{' '}
          <b className="font-kr">에</b>.
        </p>
      </div>
    </div>
  )
}

export default function Location() {
  return (
    <Section id="location" icon="📍" kr="위치" title="Where exactly: 위 · 아래 · 앞 · 뒤 · 옆 · 안 · 밖" tone="violet" tag="어휘2 · p.129 · 표현4 p.131">
      <Card>
        <H3 sub="Seven words. They are nouns, not prepositions — they come AFTER the place, and they always carry 에.">일곱 개의 위치</H3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {LOCS.map((l) => (
            <div key={l.kr} className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-slate-100">
              <div className="text-2xl">{l.icon}</div>
              <p className="font-kr text-3xl text-slate-900">{l.kr}</p>
              <p className="text-xs font-bold text-slate-500">{l.en}</p>
              <p className="mt-1 font-kr text-base text-violet-700">{l.ex}</p>
              <p className="text-[11px] font-semibold text-slate-400">{l.exEn}</p>
            </div>
          ))}
        </div>
      </Card>

      <Callout kind="rule" title="The frame never changes">
        <p className="font-kr text-2xl text-slate-900">A이/가 &nbsp; B &nbsp;위치에 &nbsp;있어요.</p>
        <p>
          In English the position word comes first (<i>on the bed</i>). In Korean it comes last:{' '}
          <span className="font-kr text-lg">침대 위에</span>. Say the big thing, then the spot, then 에.
        </p>
      </Callout>

      <Card>
        <H3 sub="Pick three buttons and read the sentence out loud. This is exercise 1 on p.131, with every combination available.">
          🧩 문장 만들기 · build the sentence
        </H3>
        <WhereMachine />
      </Card>

      <Card>
        <H3 sub="The dialogue from the book, in the order it actually goes: first is it there at all, then where exactly.">대화 · the two-step question</H3>
        <div className="space-y-2">
          <Line kr="가: 방 안에 시계가 있어요?" en="Is there a clock in the room?" />
          <Line kr="나: 네, 시계가 있어요." en="Yes, there is." />
          <Line kr="가: 시계가 어디에 있어요?" en="Where is the clock?" />
          <Line kr="나: 시계가 침대 위에 있어요." en="The clock is on the bed." />
        </div>
        <div className="mt-4 space-y-2 rounded-3xl bg-slate-50 p-4">
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">people work the same way</p>
          <Line kr="가: 엠마 씨가 어디에 있어요?" en="Where is Emma?" />
          <Line kr="나: 제 뒤에 있어요." en="She is behind me." />
          <Line kr="나: 알리 씨 옆에 있어요." en="She is next to Ali." />
        </div>
      </Card>

      <Callout kind="tip" title="제 뒤에, not 저 뒤에">
        <p>
          저 + 의 contracts to <span className="font-kr text-lg">제</span> — "my". 제 뒤에 = behind me, 제 앞에 = in front of me. With someone's name you
          need nothing at all: <span className="font-kr text-lg">알리 씨 옆에</span>.
        </p>
      </Callout>
    </Section>
  )
}
