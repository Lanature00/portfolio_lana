import { el, all } from '../utils/dom'

const EMAIL = 'lanagilbart@gmail.com'

type Topic = {
  subject: string
  placeholder: string
  dot: string
}

const topics: Record<string, Topic> = {
  alt: { subject: 'une alternance', placeholder: "Le poste, l'équipe, le rythme envisagé…", dot: 'var(--data)' },
  pro: { subject: 'un projet', placeholder: "L'idée, le délai, ce dont vous avez besoin…", dot: 'var(--ui)' },
  other: { subject: 'autre chose', placeholder: 'Dites-moi tout…', dot: 'var(--gra)' },
}

function aboutLabel(subject: string): string {
  return subject.startsWith('a') || subject.startsWith('u') ? `Au sujet d'${subject}` : `Au sujet de ${subject}`
}

function initLetter(): void {
  const form = el<HTMLFormElement>('[data-form]')
  const thanks = el('[data-thanks]')
  const message = el<HTMLTextAreaElement>('[data-message]')
  const dot = el('[data-topic-dot]')
  const label = el('[data-topic-label]')
  const chips = all<HTMLButtonElement>('[data-topic]')
  let topic = 'alt'

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      topic = chip.dataset.topic ?? 'alt'
      chips.forEach((other) => other.setAttribute('aria-pressed', String(other === chip)))
      message.placeholder = topics[topic].placeholder
      dot.style.background = topics[topic].dot
      label.textContent = aboutLabel(topics[topic].subject)
    })
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const name = String(data.get('nom'))
    const email = String(data.get('email'))
    const text = String(data.get('message'))

    const subject = `${aboutLabel(topics[topic].subject)} — ${name}`
    const body = `Bonjour Lana,\n\n${text}\n\nVous pouvez me répondre à ${email}.\n\nÀ très vite,\n${name}`

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    form.hidden = true
    thanks.hidden = false
  })

  el('[data-reset]').addEventListener('click', () => {
    form.reset()
    form.hidden = false
    thanks.hidden = true
  })
}

function initCopy(): void {
  const button = el<HTMLButtonElement>('[data-copy]')
  const label = el('[data-copy-label]')
  let timer = 0

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      label.textContent = 'Copié'
    } catch {
      label.textContent = 'Sélectionnez l’adresse'
    }

    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      label.textContent = 'Copier'
    }, 1800)
  })
}

initLetter()
initCopy()
