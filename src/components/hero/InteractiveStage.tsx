import { useRef } from 'react'
import { useCharacterTracking } from '../../hooks/useCharacterTracking'
import CharacterVideo from './CharacterVideo'

/** The hero's interactive area: Aseel's animated character at her desk. */
export default function InteractiveStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const { mood, lookX, wave } = useCharacterTracking(stageRef)

  return (
    <div ref={stageRef} className="relative aspect-[655/681] w-full">
      <button
        type="button"
        onClick={wave}
        className="no-press absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline-offset-[-8px]"
        aria-label="Wave at Aseel (illustrated portrait at her desk; her face and eyes follow your cursor)"
      >
        <CharacterVideo mood={mood} lookX={lookX} />
      </button>
    </div>
  )
}
