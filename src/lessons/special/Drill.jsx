import { Card, H3, Section } from '../../components/ui'
import { GapList, PickDrill } from '../drills'

/* The mixed final: everything from the five sections above, shuffled, so you cannot
   coast on "this page is about 에서". */

const MIXED = [
  { kr: '공원이 ___ 예뻐요.', en: 'The park is big and pretty.', options: ['크고', '커요고', '크다고', '커서'], answer: '크고', why: '-고 goes on the stem 크. 커요고 is the mistake everyone makes once.' },
  { kr: '도서관이 조용하고 ___.', en: 'The library is quiet and clean.', options: ['깨끗해요', '깨끗하고', '깨끗하다', '깨끗아요'], answer: '깨끗해요', why: 'The LAST predicate carries the ending. 깨끗하다 is a 하다 word → 해요.' },
  { kr: '저는 책을 읽고 ___.', en: 'I read a book and study.', options: ['공부해요', '공부하고', '공부하다', '공부아요'], answer: '공부해요', why: '하다 → 해요, and it closes the sentence.' },
  { kr: '저는 친구___ 같이 영화를 봐요.', en: 'I watch a film with a friend.', options: ['하고', '고', '에서', '에'], answer: '하고', why: '친구 is a noun → 하고 (or 와/과, (이)랑). -고 never attaches to a noun.' },
  { kr: '빵___ 우유를 사요.', en: 'I buy bread and milk.', options: ['하고', '고', '그리고', '에서'], answer: '하고', why: 'Two nouns → 하고.' },
  { kr: '운동해요. ___ 치킨을 먹어요.', en: 'I exercise. And I eat fried chicken.', options: ['그리고', '고', '하고', '그런데'], answer: '그리고', why: 'A full stop came first, so this is a new sentence → 그리고.' },
  { kr: '저는 게임을 안 해요. 게임을 안 ___.', en: 'I do not play games. I do not like games.', options: ['좋아해요', '좋아하고', '좋아요', '좋해요'], answer: '좋아해요', why: '좋아하다 → 좋아해요. 좋아요 is the adjective 좋다 and means "it is good".' },
  { kr: '저는 마트___ 바나나를 사요.', en: 'I buy bananas at the supermarket.', options: ['에서', '에', '에도', '하고'], answer: '에서', why: '사다 is an action that happens there → 에서.' },
  { kr: '저는 지금 커피숍___ 있어요.', en: 'I am at the coffee shop now.', options: ['에', '에서', '를', '하고'], answer: '에', why: '있다 takes 에, always.' },
  { kr: '시계가 침대 ___ 있어요.', en: 'The clock is on the bed.', options: ['위에', '위에서', '위를', '위가'], answer: '위에', why: 'Position word + 에 + 있어요.' },
  { kr: '배가 ___.', en: 'I am hungry.', options: ['고파요', '고프어요', '고프아요', '고퍼요'], answer: '고파요', why: '고프 loses its ㅡ; the vowel before is ㅗ → -아요 → 고파요.' },
  { kr: '저는 오늘 ___.', en: 'I am busy today.', options: ['바빠요', '바쁘어요', '바뻐요', '바쁘아요'], answer: '바빠요', why: '바쁘 loses its ㅡ; 바 is ㅏ → -아요 → 바빠요.' },
  { kr: '친구가 ___.', en: 'My friend is sad.', options: ['슬퍼요', '슬파요', '슬프어요', '슬프요'], answer: '슬퍼요', why: '슬프 loses its ㅡ; 슬 is neither ㅏ nor ㅗ → -어요 → 슬퍼요.' },
  { kr: '음악을 ___.', en: 'I listen to music.', options: ['들어요', '듣어요', '듣아요', '들아요'], answer: '들어요', why: '듣다 is a ㄷ irregular: the ㄷ becomes ㄹ before a vowel → 들어요.' },
  { kr: '커피숍에서 커피를 ___.', en: 'I drink coffee at the coffee shop.', options: ['마셔요', '마시어요', '마시요', '마사요'], answer: '마셔요', why: '마시 + 어요, and 이 + 어 contracts to 여 → 마셔요.' },
  { kr: '저는 마트___ 자주 가요.', en: 'I often go to the supermarket too.', options: ['에도', '에서도', '도에', '에만'], answer: '에도', why: '가다 → 에, then 도 on top: 에도.' },
]

const BUILD = [
  { n: 1, kr: '저는 도서관(에) 자주 가요.', en: 'I often go to the library.', why: '가다 → 에.' },
  { n: 2, kr: '도서관(에서) 책(을) 읽어요.', en: 'I read books at the library.', why: '읽다 happens there → 에서. 책 has a 받침 → 을.' },
  { n: 3, kr: '도서관이 (조용하고) 깨끗해요.', en: 'The library is quiet and clean.', why: 'Two adjectives in one sentence → stem + 고.' },
  { n: 4, kr: '저는 거기에서 책을 (읽고) 공부해요.', en: 'I read and study there.', why: 'Two verbs in one sentence → stem + 고.' },
  { n: 5, kr: '(그리고) 가끔 친구(하고) 같이 커피를 마셔요.', en: 'And sometimes I drink coffee with a friend.', why: '그리고 opens a new sentence; 하고 joins the person.' },
  { n: 6, kr: '(그런데) 저는 게임(을) (안) 해요.', en: 'But I do not play games.', why: '그런데 = but. 안 sits right in front of 해요.' },
]

export default function Drill() {
  return (
    <Section id="drill" icon="🎯" kr="연습" title="Everything, shuffled" tone="sky" tag="final check">
      <Card>
        <H3 sub="Sixteen questions covering all six sections. Each wrong answer tells you which rule you missed.">종합 문제</H3>
        <PickDrill prompt="맞는 것을 고르세요" items={MIXED} big />
      </Card>

      <Card>
        <H3 sub="A whole paragraph with the choices taken out. Tap each gap when you have decided.">📝 문단 완성 · build the paragraph</H3>
        <GapList items={BUILD} />
      </Card>

      <Card>
        <H3 sub="Say these out loud without looking anything up. If all five come out clean, the class is yours.">🎤 마지막 다섯 문장</H3>
        <ol className="space-y-2">
          {[
            'Say where you often go.',
            'Say what that place is like — two adjectives, joined with -고.',
            'Say two things you do there — two verbs, joined with -고.',
            'Add a sentence starting with 그리고, saying who you go with.',
            'Finish with 그런데 and one thing you do NOT do.',
          ].map((s, i) => (
            <li key={s} className="flex items-start gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-black text-white">{i + 1}</span>
              <span className="text-sm font-semibold leading-relaxed text-slate-700 sm:text-base">{s}</span>
            </li>
          ))}
        </ol>
      </Card>
    </Section>
  )
}
