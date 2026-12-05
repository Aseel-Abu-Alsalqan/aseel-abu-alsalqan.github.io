import { portfolioService } from '../../services/portfolioService'
import Icon from '../ui/Icon'

/** Contact grid card offering the CV: review in a viewer, download the PDF when hosted. */
export default function CvCard({ onReview }: { onReview: () => void }) {
  const cvUrl = portfolioService.getCvUrl()
  return (
    <div className="card flex h-full flex-wrap items-center gap-4 p-5 transition-colors hover:border-pink/40 sm:p-6">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pink/10 text-pink">
        <Icon name="file" className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-muted">CV</p>
        <p className="font-semibold text-ink">Aseel Ibrahim · CV</p>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={onReview} className="btn-ghost !min-h-11 !px-4 !py-2 !text-[14px]">
          Review
        </button>
        {cvUrl && (
          <a href={cvUrl} {...portfolioService.getCvDownloadProps()} className="grid h-11 w-11 place-items-center rounded-full bg-pink text-paper hover:bg-ink" aria-label="Download CV (PDF)">
            <Icon name="download" className="h-[18px] w-[18px]" />
          </a>
        )}
      </div>
    </div>
  )
}
