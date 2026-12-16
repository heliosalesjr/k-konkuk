import { useState } from 'react'
import { Callout, Card, H3, Section, Speak } from '../../components/ui'
import { TEXTS } from './data'

/* The three model texts from the handouts, sentence by sentence. The highlights are
   the particles and connectors — the parts you have to choose, as opposed to the
   vocabulary, which you only have to remember.                                     */

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function Mark({ kr, hits = [] }) {
  if (!hits.length) return <>{kr}</>
  const sorted = [...hits].sort((a, b) => b.length - a.length)
  const re = new RegExp(`(${sorted.map(esc).join('|')})`, 'g')
  return (
    <>
      {kr.split(re).map((chunk, i) =>
        hits.includes(chunk) ? (
          <span key={i} className="rounded-md bg-amber-200 px-0.5 text-slate-900">
            {chunk}
          </span>
        ) : (
          <span key={i}>{chunk}</span>
        ),
      )}
    </>
  )
}

function TextBlock({ t }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {t.ask.map((q) => (
          <span key={q} className="rounded-full bg-slate-900 px-3 py-1 font-kr text-base text-white">
            {q}
          </span>
        ))}
      </div>
      <ol className="space-y-2">
        {t.lines.map((l, i) => (
          <li key={l.kr}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className={`flex w-full items-start gap-3 rounded-2xl p-3 text-left shadow-sm ring-1 transition ${
                open === i ? 'bg-amber-50 ring-amber-300' : 'bg-white ring-slate-100 hover:bg-yellow-50'
              }`}
            >
              <Speak text={l.kr} />
              <span className="min-w-0 flex-1">
                <span className="block font-kr text-2xl leading-relaxed text-slate-900 sm:text-3xl">
                  <Mark kr={l.kr} hits={l.hits} />
                </span>
                <span className="block text-sm font-semibold text-slate-600">{l.en}</span>
              </span>
              <span className="mt-1 shrink-0 text-xs font-extrabold text-slate-300">{open === i ? '▴' : '왜?'}</span>
            </button>
            {open === i && (
              <p className="animate-pop ml-3 mt-1 border-l-2 border-violet-300 pl-3 text-sm leading-relaxed text-slate-700">{l.why}</p>
            )}
          </li>
        ))}
      </ol>
      <p className="text-center text-xs font-bold text-slate-400">tap a sentence to see why each highlighted piece is there</p>
    </div>
  )
}

export default function Writing() {
  const [id, setId] = useState(TEXTS[0].id)
  const t = TEXTS.find((x) => x.id === id)

  return (
    <Section id="writing" icon="✍️" kr="쓰기" title="The three model texts, taken apart" tone="violet" tag="쓰기1 · 말하기2">
      <Card>
        <div className="mb-4 flex flex-wrap gap-2">
          {TEXTS.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setId(x.id)}
              className={`rounded-2xl px-4 py-2 text-left shadow-sm transition ${id === x.id ? 'bg-violet-600 text-white' : 'bg-white text-slate-700 hover:bg-yellow-100'}`}
            >
              <span className="block font-kr text-xl leading-tight">{x.kr}</span>
              <span className={`block text-[11px] font-bold ${id === x.id ? 'text-white/75' : 'text-slate-500'}`}>{x.tag}</span>
            </button>
          ))}
        </div>
        <H3 sub={t.en}>{t.kr}</H3>
        <TextBlock t={t} />
      </Card>

      <Card>
        <H3 sub="Every one of the three texts is the same machine with different words in it. Fill the blanks and you have written the fourth.">
          🧱 나의 글 · your own version
        </H3>
        <div className="space-y-2 rounded-3xl bg-slate-50 p-4 font-kr text-2xl leading-loose text-slate-900 sm:text-3xl">
          <p>
            저는 <Blank w="12" hint="place" />에 자주 가요.
          </p>
          <p>
            거기에 <Blank w="10" hint="thing" />이/가 많이 있어요.
          </p>
          <p>
            <Blank w="10" hint="place" />이/가 <Blank w="8" hint="adj + 고" />고 <Blank w="8" hint="adj + 요" />.
          </p>
          <p>
            저는 거기에서 <Blank w="10" hint="verb + 고" />고 <Blank w="10" hint="verb + 요" />.
          </p>
          <p>
            그리고 가끔 <Blank w="10" hint="person" />하고 같이 <Blank w="10" hint="object" />을/를 <Blank w="8" hint="verb + 요" />.
          </p>
        </div>
        <div className="mt-4">
          <Callout kind="tip" title="Check these four things before you hand it in">
            <ol className="list-inside list-decimal space-y-0.5">
              <li>Is every verb in the -요 form? (not the dictionary form)</li>
              <li>에 for where you go, 에서 for where you do something.</li>
              <li>-고 sits on the stem — 크고, not 커요고.</li>
              <li>그리고 and 그런데 start a NEW sentence, after a full stop.</li>
            </ol>
          </Callout>
        </div>
      </Card>
    </Section>
  )
}

function Blank({ w = '10', hint }) {
  return (
    <span className="relative inline-flex flex-col items-center align-baseline">
      <span className="inline-block border-b-2 border-dashed border-slate-400" style={{ width: `${w}ch` }} />
      <span className="font-sans text-[10px] font-bold uppercase tracking-wide text-slate-400">{hint}</span>
    </span>
  )
}
