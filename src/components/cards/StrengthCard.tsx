import { motion } from 'framer-motion'
import { spotlightHandlers } from '../../hooks/useSpotlight'
import type { Strength } from '../../models/types'
import Icon from '../ui/Icon'

export default function StrengthCard({ strength }: { strength: Strength }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="card spotlight group h-full p-7 hover:border-pink/45"
      {...spotlightHandlers()}
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pink/10 text-pink transition-colors group-hover:bg-pink group-hover:text-white">
        <Icon name={strength.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-display text-[24px] text-ink">{strength.title}</h3>
      <p className="mt-3 text-muted">{strength.text}</p>
      <p className="mt-5 text-[13px] text-muted">{strength.evidence}</p>
    </motion.article>
  )
}
