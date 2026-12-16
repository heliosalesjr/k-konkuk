import { useState } from 'react'
import { Callout, Card, H3, Line, Section, Speak } from '../../components/ui'
import { PLACES } from './data'

const GROUPS = [
  { id: 'town', kr: '동네', en: 'around town', tone: 'from-emerald-100 to-lime-50' },
  { id: 'mall', kr: '백화점 안', en: 'inside the mall', tone: 'from-sky-100 to-cyan-50' },
]

// A place card. Tapping it shows what you DO there — which is the second half of
// every 말하기 answer: 어디에 가요? / 거기에서 뭐 해요?
function PlaceCard({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={`rounded-2xl bg-white p-3 text-left shadow-sm ring-1 transition hover:bg-yellow-50 ${open ? 'ring-amber-300' : 'ring-slate-100'}`}
    >
      <div className="flex items-center gap-2">
        <span className="text-2xl">{p.icon}</span>
        <div className="min-w-0">
          <p className="font-kr text-2xl leading-tight text-slate-900">{p.kr}</p>
          <p className="text-xs font-bold text-slate-500">{p.en}</p>
        </div>
      </div>
      {open && p.does && (
        <p className="animate-pop mt-2 rounded-xl bg-amber-50 px-2 py-1 font-kr text-lg text-slate-800">
          {p.kr}에서 {p.does}
        </p>
      )}
      {open && !p.does && <p className="animate-pop mt-2 rounded-xl bg-amber-50 px-2 py-1 font-kr text-lg text-slate-800">화장실이 어디에 있어요?</p>}
    </button>
  )
}

export default function Places() {
  return (
    <Section id="places" icon="🏙️" kr="장소" title="The sixteen places" tone="emerald" tag="어휘1 · p.164–165">
      <Card>
        <H3 sub="Eight outside, eight inside the department store. These are the nouns every sentence on this page is built on.">
          단어
        </H3>
        <div className="space-y-4">
          {GROUPS.map((g) => (
            <div key={g.id} className={`rounded-3xl bg-gradient-to-br ${g.tone} p-4`}>
              <p className="mb-2 font-kr text-xl text-slate-800">
                {g.kr} <span className="font-sans text-xs font-extrabold uppercase tracking-wide text-slate-500">{g.en}</span>
              </p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {PLACES.filter((p) => p.group === g.id).map((p) => (
                  <PlaceCard key={p.kr} p={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs font-bold text-slate-400">tap a place to see what you do there</p>
      </Card>

      <Card>
        <H3 sub="The four exercises on those two pages, and they are four different questions. Learn the question, not just the answer.">
          네 가지 질문 · the four questions
        </H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl bg-rose-50 p-4 ring-2 ring-rose-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-rose-700">what place is this?</p>
            <Line kr="어디예요?" en="Where is this?" />
            <Line kr="집이에요." en="It is a house." />
          </div>
          <div className="space-y-2 rounded-3xl bg-sky-50 p-4 ring-2 ring-sky-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-sky-700">where are you right now?</p>
            <Line kr="지금 어디에 있어요?" en="Where are you now?" />
            <Line kr="저는 지금 도서관에 있어요." en="I am at the library now." />
          </div>
          <div className="space-y-2 rounded-3xl bg-amber-50 p-4 ring-2 ring-amber-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-amber-700">what is inside?</p>
            <Line kr="백화점 안에 뭐가 있어요?" en="What is inside the department store?" />
            <Line kr="편의점이 있어요." en="There is a convenience store." />
          </div>
          <div className="space-y-2 rounded-3xl bg-violet-50 p-4 ring-2 ring-violet-200">
            <p className="text-xs font-extrabold uppercase tracking-wide text-violet-700">where exactly?</p>
            <Line kr="화장실이 어디에 있어요?" en="Where is the restroom?" />
            <Line kr="커피숍 옆에 있어요." en="It is next to the coffee shop." />
          </div>
        </div>
      </Card>

      <Callout kind="warn" title="어디예요? and 어디에 있어요? are not the same question">
        <p>
          <span className="font-kr text-lg">어디예요?</span> asks <b>what place this is</b> — the answer is a noun: 집이에요.
          <br />
          <span className="font-kr text-lg">어디에 있어요?</span> asks <b>where something is</b> — the answer needs 에 and 있어요: 도서관에 있어요.
        </p>
      </Callout>

      <Card>
        <H3 sub="One place, one question, one answer. Say it out loud before you read the model.">🎤 혼자 연습</H3>
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-slate-900 p-5">
          <Speak text="어디에 자주 가요?" />
          <p className="font-kr text-3xl text-white sm:text-4xl">어디에 자주 가요?</p>
        </div>
        <p className="mt-3 text-center text-sm font-semibold text-slate-600">
          Answer with any of the sixteen: <span className="font-kr text-lg text-slate-900">저는 ___에 자주 가요.</span>
        </p>
      </Card>
    </Section>
  )
}
