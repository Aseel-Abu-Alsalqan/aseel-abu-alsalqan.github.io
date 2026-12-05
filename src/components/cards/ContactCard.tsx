import { AnimatePresence, motion } from 'framer-motion'
import type { IconName } from '../../assets/icons/iconPaths'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import type { ContactChannel, ContactChannelId } from '../../models/types'
import Icon from '../ui/Icon'

const ICONS: Record<ContactChannelId, IconName> = { email: 'mail', phone: 'phone', linkedin: 'linkedin' }

/** One contact method, with a copy button when useful. */
export default function ContactCard({ channel }: { channel: ContactChannel }) {
  const { state, copy } = useCopyToClipboard()
  return (
    <div className="card flex h-full items-center gap-4 p-5 transition-colors hover:border-pink/40 sm:p-6">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pink/10 text-pink">
        <Icon name={ICONS[channel.id]} className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-muted">{channel.label}</p>
        {channel.href ? (
          <a
            href={channel.href}
            {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="block break-words font-semibold text-ink underline-offset-4 hover:text-pink hover:underline"
          >
            {channel.value}
            {channel.external && <Icon name="external" className="ml-1.5 inline h-3.5 w-3.5 align-[-1px]" />}
          </a>
        ) : (
          <p className="font-semibold text-ink">{channel.value}</p>
        )}
      </div>
      {channel.copyable && (
        <button
          type="button"
          onClick={() => copy(channel.value)}
          className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-ink hover:border-pink hover:text-pink"
          aria-label={`Copy ${channel.label.toLowerCase()}`}
        >
          <Icon name={state === 'copied' ? 'check' : 'copy'} className="h-[18px] w-[18px]" />
          <AnimatePresence>
            {state !== 'idle' && (
              <motion.span
                role="status"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute -top-9 right-0 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-[12px] font-semibold text-paper"
              >
                {state === 'copied' ? 'Copied' : 'Copy blocked'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      )}
    </div>
  )
}
