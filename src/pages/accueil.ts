const button = document.querySelector<HTMLButtonElement>('[data-badge]')
const badge = button?.querySelector<HTMLElement>('.badge')
const hint = document.querySelector<HTMLElement>('[data-hint]')

if (button && badge) {
  button.addEventListener('click', () => {
    const flipped = badge.dataset.f !== 'true'
    badge.dataset.f = String(flipped)
    button.setAttribute('aria-pressed', String(flipped))
    if (hint) hint.textContent = flipped ? 'Cliquez pour revenir' : 'Cliquez sur le badge pour le retourner'
  })
}
