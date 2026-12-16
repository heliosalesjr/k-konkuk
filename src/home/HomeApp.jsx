import { useState } from 'react'
import { FEATURED, PAGES, TOPICS, TOTAL_SECTIONS, UNITS, pageOf, pagesOfUnit, stageLabel, unitOf } from '../course'
import { Speak } from '../components/ui'

/* The course map. Two ways in, because there are two ways you look for something:
   by unit  — "what did we do that week?"
   by topic — "where is the past tense explained?"                                   */

function UnitBlock({ unit }) {
  const pages = pagesOfUnit(unit.id)
  const count = pages.reduce((n, p) => n + p.sections.filter((s) => !['start', 'top'].includes(s.id)).length, 0)
  return (
    <div className={`rounded-[2rem] bg-white/90 p-5 shadow-md ring-2 ${unit.ring} sm:p-6`}>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-2xl text-xl font-black text-white ${unit.dot}`}>{unit.n}</span>
        <div className="min-w-0 flex-1">
          <h3 className="font-kr text-3xl leading-tight text-slate-900">
            {unit.icon} {unit.kr}
          </h3>
          <p className="text-sm font-extrabold uppercase tracking-wide text-slate-500">{unit.en}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">{count} sections</span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-slate-700">{unit.blurb}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {pages.map((p) => (
          <a key={p.id} href={p.href} className={`rounded-2xl bg-gradient-to-br ${unit.tone} p-4 shadow-sm transition hover:scale-[1.01]`}>
            <div className="font-kr text-2xl leading-tight text-slate-900">
              {p.icon} {p.kr}
            </div>
            <div className="text-xs font-bold text-slate-700">{p.en}</div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {p.sections
                .filter((s) => !['start', 'top'].includes(s.id))
                .map((s) => (
                  <span key={s.id} className="rounded-lg bg-white/70 px-1.5 py-0.5 font-kr text-xs text-slate-700">
                    {s.label}
                  </span>
                ))}
            </div>
          </a>
        ))}
      </div>
      <p className="mt-2.5 text-xs font-semibold text-slate-400">from {unit.source}</p>
    </div>
  )
}

// One topic, shown as the ladder it actually is. The steps are ALWAYS visible — this is
// the index, so hiding the destinations behind a click would defeat the point.
function TopicRow({ topic }) {
  const [detail, setDetail] = useState(false)
  const stages = topic.stages.map(stageLabel)
  return (
    <div className="rounded-2xl bg-white/90 p-3 shadow-sm ring-1 ring-white">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <span className="text-xl">{topic.icon}</span>
        <span className="font-kr text-xl text-slate-900">{topic.kr}</span>
        <span className="text-sm font-bold text-slate-500">{topic.en}</span>
        {stages.length > 1 && (
          <button
            type="button"
            onClick={() => setDetail(!detail)}
            className="ml-auto rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-extrabold text-slate-500 transition hover:bg-yellow-200 hover:text-slate-800"
          >
            {stages.length} steps {detail ? '▴' : '▾'}
          </button>
        )}
      </div>

      <ol className="mt-2 flex flex-wrap items-center gap-1.5">
        {stages.map((st, i) => (
          <li key={st.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden className="text-sm font-black text-slate-300">→</span>}
            <a
              href={st.href}
              title={`${st.page.kr} · ${topic.stages[i].adds}`}
              className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-2.5 py-1 transition hover:bg-yellow-100"
            >
              <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-black text-white ${st.unit.dot}`}>{st.unit.n}</span>
              <span className="font-kr text-base text-slate-800">{st.section.label}</span>
            </a>
          </li>
        ))}
      </ol>

      {detail && (
        <ol className="animate-pop mt-2 space-y-1">
          {stages.map((st, i) => (
            <li key={st.href} className="flex items-start gap-2 rounded-xl bg-slate-50 px-2.5 py-1.5 text-xs leading-snug">
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-white ${st.unit.dot}`}>
                {i + 1}
              </span>
              <span className="text-slate-600">
                <span className="font-kr text-sm text-slate-900">{st.page.kr}</span> — {topic.stages[i].adds}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

/* The newest class, pinned above the map. Everything below this card is an archive;
   this one is the lesson you are actually revising this week.                       */
function FeaturedCard() {
  const page = pageOf(FEATURED.page)
  const unit = unitOf(FEATURED.page)
  const sections = page.sections.filter((s) => !['start', 'top'].includes(s.id))
  return (
    <a
      href={page.href}
      className="group block overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-fuchsia-400 via-violet-400 to-sky-400 p-[3px] shadow-xl transition hover:scale-[1.005]"
    >
      <div className="rounded-[2.4rem] bg-white/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-fuchsia-600 px-3 py-1 text-xs font-black uppercase tracking-widest text-white">⭐ 새 수업 · new</span>
          <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400">{FEATURED.kicker}</span>
        </div>
        <h2 className="mt-3 font-kr text-5xl leading-tight text-slate-900 sm:text-6xl">
          {page.icon} {page.kr}
        </h2>
        <p className="text-lg font-extrabold text-slate-700 sm:text-xl">{page.en}</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">{FEATURED.blurb}</p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.highlights.map((h) => (
            <div key={h.kr} className="rounded-2xl bg-gradient-to-br from-fuchsia-50 to-sky-50 p-3 ring-1 ring-fuchsia-100">
              <div className="text-xl">{h.icon}</div>
              <p className="font-kr text-xl leading-tight text-slate-900">{h.kr}</p>
              <p className="text-[11px] font-bold leading-snug text-slate-500">{h.en}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {sections.map((s) => (
            <span key={s.id} className="rounded-lg bg-slate-100 px-2 py-0.5 font-kr text-sm text-slate-700">
              {s.label}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-slate-900 px-5 py-2 text-sm font-extrabold text-white transition group-hover:bg-fuchsia-600">
            수업 열기 · open the lesson →
          </span>
          <span className="text-xs font-bold text-slate-400">
            유닛 {unit.n} · {unit.kr} · {unit.source}
          </span>
        </div>
      </div>
    </a>
  )
}

export default function HomeApp() {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const topics = needle
    ? TOPICS.filter(
        (t) =>
          t.kr.includes(q.trim()) ||
          t.en.toLowerCase().includes(needle) ||
          t.stages.some((s) => s.adds.toLowerCase().includes(needle)),
      )
    : TOPICS

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-5xl space-y-10 px-4 pb-24 pt-6">
        <header className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-yellow-300 via-rose-300 to-sky-300 p-6 shadow-xl sm:p-10">
          <div className="pointer-events-none absolute -right-6 -top-6 text-[9rem] opacity-20 sm:text-[13rem]">🇰🇷</div>
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-800/70">Hélio&apos;s Way</p>
          <h1 className="mt-2 font-kr text-5xl leading-tight text-slate-900 sm:text-7xl">한국어 1-1</h1>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">Korean Regular Course</p>
          <p className="mt-4 max-w-2xl text-base font-semibold text-slate-800 sm:text-lg">
            {UNITS.length} units · {PAGES.length} pages · {TOTAL_SECTIONS} sections. Start at unit 1 and read forward, or use the topic index below to jump
            straight to a subject.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Speak text="한국어 공부를 시작해요" />
            <span className="text-sm font-bold text-slate-800">Tap 🔊 anywhere in the course to hear Korean out loud.</span>
          </div>
        </header>

        <FeaturedCard />

        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">📚 By unit</h2>
            <p className="text-sm text-slate-600">The order the classes happened in — which is also the order of difficulty.</p>
          </div>
          {UNITS.map((u) => (
            <UnitBlock key={u.id} unit={u} />
          ))}
        </section>

        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-2xl font-extrabold text-slate-900">🔎 By topic</h2>
              <p className="max-w-2xl text-sm text-slate-600">
                A subject is not taught once and dropped — it comes back, each time with more to it. Open a topic to see its whole ladder and where each step
                lives.
              </p>
            </div>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="search a topic…"
              aria-label="Search topics"
              className="w-48 rounded-2xl border-2 border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold shadow-sm focus:border-violet-400 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-3 rounded-2xl bg-white/70 px-4 py-2 text-xs font-bold text-slate-600">
            {UNITS.map((u) => (
              <span key={u.id} className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${u.dot}`} /> {u.n} · {u.kr}
              </span>
            ))}
          </div>
          <div className="space-y-2">
            {topics.map((t) => (
              <TopicRow key={t.id} topic={t} />
            ))}
            {!topics.length && <p className="rounded-2xl bg-white/80 p-4 text-center text-sm text-slate-500">No topic matches “{q}”.</p>}
          </div>
        </section>

        <footer className="pt-4 text-center">
          <p className="font-kr text-3xl text-slate-700">화이팅! 💪</p>
          <p className="text-sm text-slate-500">Korean Regular Course · Hélio&apos;s Way</p>
        </footer>
      </main>
    </div>
  )
}
