import { navigationService } from '../../services/navigationService'
import { portfolioService } from '../../services/portfolioService'

export default function Footer() {
  const p = portfolioService.getProfile()
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 text-[14px] text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {p.fullName} · {p.title}</p>
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); navigationService.scrollTo('top') }}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 hover:text-pink"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
