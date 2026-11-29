const button = document.querySelector<HTMLButtonElement>('[data-badge]')
const badge = button?.querySelector<HTMLElement>('.badge')
const hint = document.querySelector<HTMLElement>('[data-hint]')
const touch = window.matchMedia('(hover: none)').matches
const label = (flipped: boolean): string => {
  if (flipped) return touch ? 'Touchez pour revenir' : 'Cliquez pour revenir'
  return touch ? 'Touchez le badge pour le retourner' : 'Cliquez sur le badge pour le retourner'
}

if (hint) hint.textContent = label(false)

if (button && badge) {
  button.addEventListener('click', () => {
    const flipped = badge.dataset.f !== 'true'
    badge.dataset.f = String(flipped)
    button.setAttribute('aria-pressed', String(flipped))
    if (hint) hint.textContent = label(flipped)
  })
}
