import { Callout, Card, H3, Line, Section } from '../../components/ui'
import { PickDrill } from '../drills'

/* 에 against 에서 is the particle this unit lives on: 어디에 자주 가요? / 거기에서 뭐 해요?
   The rest (을/를, 도, 하고) are here because the 쓰기 texts cannot be written without them. */

const EE = [
  { kr: '저는 도서관에 가요.', en: 'I go to the library.', why: 'going somewhere' },
  { kr: '저는 지금 집에 있어요.', en: 'I am at home now.', why: '있다 / 없다' },
  { kr: '시계가 침대 위에 있어요.', en: 'The clock is on the bed.', why: 'a position word' },
]

const ESEO = [
  { kr: '도서관에서 책을 읽어요.', en: 'I read a book at the library.', why: 'an action happens there' },
  { kr: '마트에서 바나나를 사요.', en: 'I buy bananas at the supermarket.', why: 'an action happens there' },
  { kr: '공원에서 산책해요.', en: 'I take a walk in the park.', why: 'an action happens there' },
]

const DRILL = [
  { kr: '저는 학교___ 가요.', en: 'I go to school.', options: ['에', '에서'], answer: '에', why: '가다 — you are moving to it, so 에.' },
  { kr: '학교___ 한국어를 배워요.', en: 'I learn Korean at school.', options: ['에', '에서'], answer: '에서', why: '배우다 happens there → 에서.' },
  { kr: '저는 지금 커피숍___ 있어요.', en: 'I am at the coffee shop now.', options: ['에', '에서'], answer: '에', why: '있다 always takes 에, even though you are physically there.' },
  { kr: '커피숍___ 커피를 마셔요.', en: 'I drink coffee at the coffee shop.', options: ['에', '에서'], answer: '에서', why: '마시다 is an action → 에서.' },
  { kr: '편의점이 백화점 안___ 있어요.', en: 'The convenience store is inside the department store.', options: ['에', '에서'], answer: '에', why: '안/위/옆 + 에 + 있어요. Never 안에서 있어요.' },
  { kr: '집___ 요리해요.', en: 'I cook at home.', options: ['에', '에서'], answer: '에서', why: '요리하다 is an action → 에서.' },
  { kr: '저는 마트___ 자주 가요.', en: 'I often go to the supermarket too.', options: ['에도', '에서도'], answer: '에도', why: '가다 → 에, and 도 "also" is glued on the end: 에 + 도.' },
  { kr: '밥___ 먹어요.', en: 'I eat a meal.', options: ['을', '를'], answer: '을', why: '밥 ends in ㅂ — 받침 O → 을.' },
  { kr: '커피___ 마셔요.', en: 'I drink coffee.', options: ['을', '를'], answer: '를', why: '커피 ends in a vowel — 받침 X → 를.' },
  { kr: '영화___ 봐요.', en: 'I watch a film.', options: ['을', '를'], answer: '를', why: '영화 ends in a vowel → 를.' },
  { kr: '책___ 읽어요.', en: 'I read a book.', options: ['을', '를'], answer: '을', why: '책 ends in ㄱ → 을.' },
  { kr: '친구___ 같이 쇼핑해요.', en: 'I go shopping with a friend.', options: ['하고', '에서'], answer: '하고', why: 'N하고 같이 = together with N.' },
]

export default function Particles() {
  return (
    <Section id="particles" icon="🧲" kr="조사" title="에 · 에서 · 을/를 · 도 · 하고" tone="emerald" tag="the particles the 쓰기 text needs">
      <Card>
        <H3 sub="Same place, two particles. The question is not where you are — it is whether something HAPPENS there.">
          에 vs 에서 · the one that decides everything
        </H3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-sky-50 p-4 ring-2 ring-sky-200">
            <p className="font-kr text-5xl text-sky-900">에</p>
            <p className="mt-1 text-sm font-extrabold uppercase tracking-wide text-sky-700">where you GO · where something IS</p>
            <p className="mt-2 text-sm font-bold text-slate-600">가다 · 오다 · 있다 · 없다</p>
            <div className="mt-2 space-y-2">
              {EE.map((l) => (
                <Line key={l.kr} kr={l.kr} en={l.en} />
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-emerald-50 p-4 ring-2 ring-emerald-200">
            <p className="font-kr text-5xl text-emerald-900">에서</p>
            <p className="mt-1 text-sm font-extrabold uppercase tracking-wide text-emerald-700">where you DO something</p>
            <p className="mt-2 text-sm font-bold text-slate-600">먹다 · 사다 · 읽다 · 공부하다 · 운동하다 …</p>
            <div className="mt-2 space-y-2">
              {ESEO.map((l) => (
                <Line key={l.kr} kr={l.kr} en={l.en} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <Callout kind="warn" title="있다 breaks the pattern on purpose">
            <p>
              You are physically inside the library, yet it is{' '}
              <span className="font-kr text-lg">도서관<b>에</b> 있어요</span>. 있다 is not an action — it is a position. Group it with 가다, not with 읽다.
            </p>
          </Callout>
        </div>
      </Card>

      <Card>
        <H3 sub="The rest of the toolbox, in one place. Each is picked by the 받침 of the word in front of it — or by nothing at all.">
          나머지 조사
        </H3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
            <p className="font-kr text-3xl text-slate-900">을 / 를</p>
            <p className="text-xs font-bold text-slate-500">the object</p>
            <p className="mt-1.5 font-kr text-lg text-slate-700">책을 · 커피를</p>
            <p className="text-[11px] font-semibold text-slate-400">받침 O → 을 · 받침 X → 를</p>
          </div>
          <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
            <p className="font-kr text-3xl text-slate-900">이 / 가</p>
            <p className="text-xs font-bold text-slate-500">the subject, with 있다 and adjectives</p>
            <p className="mt-1.5 font-kr text-lg text-slate-700">편의점이 · 공원이 · 시계가</p>
            <p className="text-[11px] font-semibold text-slate-400">받침 O → 이 · 받침 X → 가</p>
          </div>
          <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
            <p className="font-kr text-3xl text-slate-900">도</p>
            <p className="text-xs font-bold text-slate-500">also, too</p>
            <p className="mt-1.5 font-kr text-lg text-slate-700">마트에도 · 저도</p>
            <p className="text-[11px] font-semibold text-slate-400">never changes; 은/는/이/가 step aside for it</p>
          </div>
          <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
            <p className="font-kr text-3xl text-slate-900">하고</p>
            <p className="text-xs font-bold text-slate-500">and · with (nouns only)</p>
            <p className="mt-1.5 font-kr text-lg text-slate-700">친구하고 같이</p>
            <p className="text-[11px] font-semibold text-slate-400">never changes</p>
          </div>
        </div>
      </Card>

      <Card>
        <H3 sub="Twelve gaps, shuffled. The explanation under each answer tells you which rule fired.">🎯 조사 연습</H3>
        <PickDrill prompt="어떤 조사예요?" items={DRILL} big />
      </Card>
    </Section>
  )
}
