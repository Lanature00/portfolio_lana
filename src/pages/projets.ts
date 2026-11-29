import { projets, type Discipline, type Projet } from '../data/projets'
import { url } from '../utils/url'
import { el, all } from '../utils/dom'
import { ARROW } from '../components/icons'

type Filter = Discipline | 'all'
type View = 'grid' | 'time'

type Soon = {
  title: string
  discipline: Discipline
  label: string
  year: string
  description: string
  icon: string
}

const colors: Record<Discipline, { dot: string; tint: string; icon: string }> = {
  graphisme: { dot: 'var(--gra)', tint: 'var(--gra-t)', icon: '/img/a-propos/graphisme.webp' },
  ui: { dot: 'var(--ui)', tint: 'var(--ui-t)', icon: '/img/a-propos/ui.webp' },
  code: { dot: 'var(--dev)', tint: 'var(--dev-t)', icon: '/img/a-propos/code.webp' },
  data: { dot: 'var(--data)', tint: 'var(--data-t)', icon: '/img/a-propos/data.webp' },
}

const filters: { id: Filter; label: string; swatch: string }[] = [
  { id: 'all', label: 'Tout', swatch: 'conic-gradient(var(--gra) 0 25%,var(--ui) 0 50%,var(--dev) 0 75%,var(--data) 0)' },
  { id: 'graphisme', label: 'Graphisme', swatch: 'var(--gra)' },
  { id: 'ui', label: 'UI/UX', swatch: 'var(--ui)' },
  { id: 'code', label: 'Code', swatch: 'var(--dev)' },
  { id: 'data', label: 'Data', swatch: 'var(--data)' },
]

const soon: Soon[] = [
  { title: 'Bulle — « Tes Records »', discipline: 'data', label: 'Data', year: '2026', description: "Le tableau des records personnels d'une app de concentration : 4 KPI créés de A à Z.", icon: colors.data.icon },
  { title: 'Artik — trois supports', discipline: 'graphisme', label: 'Graphisme', year: '2026', description: 'Deux kakémonos, un logo refondu et une carte de vœux illustrée, pendant ma mission de graphiste.', icon: colors.graphisme.icon },
  { title: 'Ce portfolio', discipline: 'ui', label: 'UI/UX', year: '2026', description: 'Identité, maquettes dans Figma puis code à la main : la démarche complète, de la recherche au site en ligne.', icon: colors.ui.icon },
]

const cases = projets.filter((p) => p.href)

let filter: Filter = 'all'
let view: View = 'grid'
let spot = 0

const keep = <T extends { discipline: Discipline }>(item: T): boolean => filter === 'all' || item.discipline === filter

function dotPill(discipline: Discipline, label: string, extra = ''): string {
  return `<span class="pill pill--sm${extra}"><i class="dot" style="background:${colors[discipline].dot}"></i>${label}</span>`
}

function caseCard(p: Projet, i: number): string {
  return `
    <a class="pcard card lift" href="${url(p.href ?? '')}" style="animation-delay:${i * 60}ms">
      <div class="pcard__media"><img src="${url(p.image)}" alt="" loading="lazy" style="object-position:${p.imagePosition ?? '50% 50%'}">${dotPill(p.discipline, p.label, ' pcard__tag')}<span class="iconbtn pcard__go" aria-hidden="true">${ARROW}</span></div>
      <div class="pcard__body"><span class="h3">${p.title}</span><span class="body">${p.description}</span></div>
      <div class="pcard__row"><span class="mono">${p.tools ?? ''}</span><span class="mono">${p.year}</span></div>
    </a>`
}

function soonRow(s: Soon): string {
  return `
    <div class="row card">
      <span class="row__ic" style="background:${colors[s.discipline].tint}"><img src="${url(s.icon)}" alt=""></span>
      <span class="row__t">
        <span style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><span class="h3" style="font-size:19px">${s.title}</span>${dotPill(s.discipline, s.label)}</span>
        <span class="body" style="font-size:14px">${s.description}</span>
        <span class="pill pill--sm soonp" style="align-self:flex-start">Étude de cas à venir</span>
      </span>
    </div>`
}

function renderSpot(): void {
  const p = cases[((spot % cases.length) + cases.length) % cases.length]
  const n = cases.indexOf(p) + 1
  const link = url(p.href ?? '')

  el<HTMLAnchorElement>('[data-spot-link]').href = link
  el<HTMLAnchorElement>('[data-spot-cta]').href = link
  const img = el<HTMLImageElement>('[data-spot-img]')
  img.src = url(p.image)
  img.style.objectPosition = p.imagePosition ?? '50% 50%'
  el('[data-spot-dot]').style.background = colors[p.discipline].dot
  el('[data-spot-tag]').textContent = p.label
  el('[data-spot-year]').textContent = p.year
  el('[data-spot-title]').textContent = p.title
  el('[data-spot-desc]').textContent = p.description
  el('[data-spot-tools]').innerHTML = (p.tools ?? '').split(' · ').filter(Boolean).map((t) => `<span>${t}</span>`).join('')
  el('[data-spot-count]').textContent = `${n} / ${cases.length}`
  el('[data-spot-track]').style.width = `${Math.round((n / cases.length) * 100)}%`
}

function renderFilters(): void {
  el('[data-filters]').innerHTML = filters
    .map((f) => `<button type="button" aria-pressed="${f.id === filter}" data-filter="${f.id}"><i style="background:${f.swatch}"></i>${f.label}</button>`)
    .join('')

  all<HTMLButtonElement>('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter as Filter
      render()
    })
  })
}

function renderGrid(): void {
  const shownCases = cases.filter(keep)
  const shownSoon = soon.filter(keep)

  el('[data-grid]').innerHTML = shownCases.map(caseCard).join('')

  const soonBox = el('[data-soon]')
  soonBox.hidden = shownSoon.length === 0
  soonBox.innerHTML = shownSoon.length
    ? `<div class="head" style="margin-bottom:12px"><div class="head__t"><h2 class="h3" style="font-size:28px">En <em>préparation</em></h2><p class="body">Des projets réels, dont l'étude de cas arrive bientôt.</p></div></div>${shownSoon.map(soonRow).join('')}`
    : ''

  const total = shownCases.length + shownSoon.length
  el('[data-shown]').textContent = `${total} projet${total > 1 ? 's' : ''}`
}

function renderYears(): void {
  type Item = { title: string; discipline: Discipline; label: string; year: string; thumb: string; href?: string; small: boolean }

  const items: Item[] = [
    ...cases.filter(keep).map((p) => ({ title: p.title, discipline: p.discipline, label: p.label, year: p.year, thumb: p.image, href: p.href, small: false })),
    ...soon.filter(keep).map((s) => ({ title: s.title, discipline: s.discipline, label: s.label, year: s.year, thumb: s.icon, small: true })),
  ]

  el('[data-time-view]').innerHTML = ['2026', '2025', '2024']
    .map((year) => {
      const list = items.filter((item) => item.year === year)
      if (!list.length) return ''

      const cards = list
        .map((item) => {
          const inner = `<span class="mini__img" style="background:${colors[item.discipline].tint}"><img class="${item.small ? 's' : ''}" src="${url(item.thumb)}" alt=""></span><span>${dotPill(item.discipline, item.label).replace('pill--sm"', 'pill--sm" style="box-shadow:none;height:24px"')}<b>${item.title}</b></span>`
          return item.href ? `<a class="mini card lift" href="${url(item.href)}">${inner}</a>` : `<div class="mini card">${inner}</div>`
        })
        .join('')

      return `<div class="year"><div class="year__t"><b>${year}</b><span class="meta">${list.length} projet${list.length > 1 ? 's' : ''}</span></div><div class="year__l">${cards}</div></div>`
    })
    .join('')
}

function render(): void {
  renderFilters()
  renderGrid()
  renderYears()
  el('[data-grid-view]').hidden = view !== 'grid'
  el('[data-time-view]').hidden = view !== 'time'
  all<HTMLButtonElement>('[data-view]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === view)))
}

all<HTMLButtonElement>('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    view = button.dataset.view as View
    render()
  })
})

el('[data-spot-prev]').addEventListener('click', () => {
  spot -= 1
  renderSpot()
})

el('[data-spot-next]').addEventListener('click', () => {
  spot += 1
  renderSpot()
})

renderSpot()
render()
