import { all } from '../utils/dom'

const links = all<HTMLAnchorElement>('[data-toc] a')
const sections = links
  .map((link) => document.querySelector<HTMLElement>(link.hash))
  .filter((section): section is HTMLElement => section !== null)

let ticking = false

function update(): void {
  const line = window.innerHeight * 0.4
  const current = sections.filter((section) => section.getBoundingClientRect().top <= line).pop() ?? sections[0]
  if (!current) return
  links.forEach((link) => link.setAttribute('aria-current', String(link.hash === `#${current.id}`)))
}

window.addEventListener(
  'scroll',
  () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      update()
      ticking = false
    })
  },
  { passive: true },
)

update()
