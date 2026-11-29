import { url } from '../utils/url'
import { ARROW_UP } from './icons'

type FooterLink = {
  label: string
  href: string
  external?: boolean
}

const pages: FooterLink[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Projets', href: '/projets.html' },
  { label: 'À propos', href: '/a-propos.html' },
  { label: 'Contact', href: '/contact.html' },
]

const socials: FooterLink[] = [
  { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/lana-gilbart-lagy27061401', external: true },
  { label: 'GitHub ↗', href: 'https://github.com/lanature00', external: true },
  { label: 'CV (PDF) ↓', href: '/cv/lana-gilbart-cv.pdf' },
]

export function parisTime(): string {
  return new Date().toLocaleTimeString('fr-FR', {
    timeZone: 'Europe/Paris',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function startClocks(): void {
  const tick = (): void => {
    const now = parisTime()
    document.querySelectorAll<HTMLElement>('[data-clock]').forEach((el) => {
      el.textContent = now
    })
  }

  tick()
  window.setInterval(tick, 30000)
}

export function renderFooter(): void {
  const target = document.querySelector<HTMLElement>('[data-footer]')
  if (!target) return

  const pageLinks = pages.map((link) => `<a href="${url(link.href)}">${link.label}</a>`).join('')
  const socialLinks = socials
    .map((link) => {
      const target = link.external ? ' target="_blank" rel="noopener"' : ''
      const href = link.external ? link.href : url(link.href)
      return `<a href="${href}"${target}>${link.label}</a>`
    })
    .join('')

  target.outerHTML = `
    <footer class="foot wrap">
      <div class="foot__card card">
        <div class="foot__top">
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px">
            <span class="h2">Merci pour <em>la visite</em>.</span>
            <span class="body">Une question, une alternance, un projet ? <a href="mailto:lanagilbart@gmail.com" style="color:var(--ink)">lanagilbart@gmail.com</a></span>
          </div>
          <a class="iconbtn" href="#top" aria-label="Revenir en haut">${ARROW_UP}</a>
        </div>
        <div class="foot__cols">
          <div><span class="meta">Pages</span>${pageLinks}</div>
          <div><span class="meta">Réseaux</span>${socialLinks}</div>
          <div><span class="meta">En ce moment</span><span class="status">En recherche d'alternance</span><span class="body">Paris · <time data-clock>${parisTime()}</time></span></div>
          <div><span class="meta">Les nuances</span><span style="display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--ink-2)"><span style="display:inline-flex;align-items:center;gap:7px"><i class="dot d-gra"></i>Graphisme</span><span style="display:inline-flex;align-items:center;gap:7px"><i class="dot d-ui"></i>UI/UX</span><span style="display:inline-flex;align-items:center;gap:7px"><i class="dot d-dev"></i>Code</span><span style="display:inline-flex;align-items:center;gap:7px"><i class="dot d-data"></i>Data</span></span></div>
        </div>
        <div class="foot__bottom"><span>© 2026 Lana Gilbart</span><span class="em" style="font-size:16px;color:var(--ink-2)">Coder sa créativité</span><span>Maquetté dans Figma · codé à la main</span></div>
      </div>
    </footer>
  `
}
