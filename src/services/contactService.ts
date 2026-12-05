// Contact service: builds contact channels and wraps the clipboard integration.
import type { ContactChannel } from '../models/types'
import { portfolioService } from './portfolioService'

export const contactService = {
  getChannels(): ContactChannel[] {
    const p = portfolioService.getProfile()
    return [
      { id: 'email', label: 'Email', value: p.email, href: `mailto:${p.email}`, copyable: true },
      { id: 'phone', label: 'Phone', value: p.phone, href: p.phoneHref, copyable: true },
      { id: 'linkedin', label: 'LinkedIn', value: p.linkedinLabel, href: p.linkedin, external: true },
    ]
  },

  /** Copy text to the clipboard; resolves false when the browser refuses (e.g. sandboxed frames). */
  async copy(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return legacyCopy(text)
    }
  },
}

function legacyCopy(text: string): boolean {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}
