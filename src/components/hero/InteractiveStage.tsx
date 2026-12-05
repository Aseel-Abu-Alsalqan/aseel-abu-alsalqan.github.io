import { useEffect, useRef, useState } from 'react'
import { useCharacterTracking } from '../../hooks/useCharacterTracking'
import CharacterVideo from './CharacterVideo'

/** The hero's interactive area: Aseel's animated character at her desk. */
export default function InteractiveStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const { lookX } = useCharacterTracking(stageRef)
  const [greet, setGreet] = useState(0)

  // a click anywhere in the hero: she takes the headphones off (first time) and says hi
  useEffect(() => {
    const hero = stageRef.current?.closest('section')
    if (!hero) return
    const onClick = () => setGreet((n) => n + 1)
    hero.addEventListener('click', onClick)
    return () => hero.removeEventListener('click', onClick)
  }, [])

  return (
    <div ref={stageRef} className="relative aspect-[655/681] w-full">
      <button
        type="button"
        className="no-press absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline-offset-[-8px]"
        aria-label="Say hi to Aseel (illustrated portrait at her desk; her head follows your cursor)"
      >
        <CharacterVideo lookX={lookX} greet={greet} />
      </button>
    </div>
  )
}
