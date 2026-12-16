import { LessonShell } from '../shell'
import Places from './Places'
import Location from './Location'
import Verbs from './Verbs'
import Adjectives from './Adjectives'
import Present from './Present'
import Particles from './Particles'
import Join from './Join'
import Writing from './Writing'
import Drill from './Drill'

export default function SpecialApp() {
  return (
    <LessonShell
      id="special"
      kr="특별 복습"
      title="Back to the start: places, verbs, adjectives — and how to join them"
      source="1–4과 · 어휘 · 위치 · 쓰기"
      intro="The class went back to the beginning of the book, so everything here is in the present tense and nothing else. The sixteen places, the seven position words, the two verb lists, the adjectives — and then the part that actually makes a sentence long: -고, 그리고, 그런데 and 하고, each with its own job."
    >
      <Places />
      <Location />
      <Verbs />
      <Adjectives />
      <Present />
      <Particles />
      <Join />
      <Writing />
      <Drill />
    </LessonShell>
  )
}
