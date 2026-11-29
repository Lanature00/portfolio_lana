import { url, currentPath } from '../utils/url'
import { ARROW, DOCK_ICONS } from './icons'

type NavLink = {
  label: string
  href: string
}

const links: NavLink[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Projets', href: '/projets.html' },
  { label: 'À propos', href: '/a-propos.html' },
  { label: 'Contact', href: '/contact.html' },
]

function currentHref(): string {
  const path = currentPath()
  if (path.startsWith('/projets/')) return '/projets.html'
  return path
}

const dockKeys = ['accueil', 'projets', 'apropos', 'contact']

export function renderHeader(): void {
  const target = document.querySelector<HTMLElement>('[data-header]')
  if (!target) return

  const active = currentHref()

  const items = links
    .map((link) => {
      const current = link.href === active ? ' aria-current="page"' : ''
      return `<a href="${url(link.href)}"${current}>${link.label}</a>`
    })
    .join('')

  const dock = links
    .map((link, i) => {
      const current = link.href === active ? ' aria-current="page"' : ''
      return `<a href="${url(link.href)}"${current}>${DOCK_ICONS[dockKeys[i]]}${link.label}</a>`
    })
    .join('')

  target.outerHTML = `
    <div class="nav-bar wrap">
      <nav class="nav glass" aria-label="Navigation principale">
        <a class="brand" href="${url('/')}" aria-label="Accueil — Lana Gilbart"><span class="avatar" aria-hidden="true">L</span><span class="wordmark">Lana Gilbart</span></a>
        <div class="links">${items}</div>
        <a class="btn btn--ink btn--sm" href="${url('/contact.html')}">Me contacter<span class="ic">${ARROW}</span></a>
      </nav>
    </div>
  `

  document.querySelector('.page')?.insertAdjacentHTML(
    'beforeend',
    `<div class="dock-row"><nav class="dock glass" aria-label="Navigation mobile">${dock}</nav></div>`,
  )
}
