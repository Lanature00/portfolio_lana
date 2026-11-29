const LEAF = '#5F7D55'
const PETALS = ['#F2C4D1', '#F7D9E1', '#EDB9C8', '#FBE8EC']

type Point = [number, number]

function rad(deg: number): number {
  return (deg * Math.PI) / 180
}

function branch(x0: number, y0: number, length: number, angle: number, leaves: number, size: number, flip = 1): string {
  const pts: Point[] = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const a = rad(angle + flip * 22 * t)
    pts.push([x0 + Math.cos(a) * length * t, y0 + Math.sin(a) * length * t])
  }

  const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')
  let out = `<path d="${d}" stroke="${LEAF}" stroke-width="${(size * 0.09).toFixed(1)}" fill="none" stroke-linecap="round"/>`

  for (let k = 0; k < leaves; k++) {
    const t = 0.12 + (0.85 * k) / Math.max(1, leaves - 1)
    const [x, y] = pts[Math.floor(t * 40)]
    const side = k % 2 ? 1 : -1
    const a = angle + flip * 22 * t + side * 48
    const s = size * (1.05 - 0.45 * t)
    const cx = (x + Math.cos(rad(a)) * s * 0.55).toFixed(1)
    const cy = (y + Math.sin(rad(a)) * s * 0.55).toFixed(1)
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${(s * 0.58).toFixed(1)}" ry="${(s * 0.22).toFixed(1)}" transform="rotate(${a.toFixed(1)} ${cx} ${cy})" fill="${LEAF}"/>`
  }

  return out
}

function leafSvg(size: number, inner: string, style: string, origin: string): string {
  return `<svg class="leaf" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="${style};--o:${origin}" aria-hidden="true">${inner}</svg>`
}

function leavesHTML(): string {
  const right = branch(560, -20, 520, 125, 9, 120) + branch(600, -10, 420, 100, 7, 100, -1) + branch(480, 40, 300, 150, 6, 90)
  const middle = branch(-20, 60, 460, 30, 8, 110, -1) + branch(-30, 200, 340, 10, 6, 90)
  const bottom = branch(520, 0, 480, 140, 8, 110) + branch(560, 120, 300, 160, 5, 90, -1)
  const left = branch(60, -20, 520, 55, 9, 120, -1) + branch(20, -10, 420, 80, 7, 100) + branch(140, 40, 300, 30, 6, 90, -1)

  return (
    leafSvg(640, right, 'right:-40px;top:-30px', '100% 0') +
    leafSvg(520, middle, 'left:-40px;top:38%', '0 20%') +
    leafSvg(620, bottom, 'right:-30px;top:70%', '100% 0') +
    leafSvg(640, left, 'left:-60px;top:460px', '0 0')
  )
}

function petalsHTML(count: number): string {
  const rows = [0, 0, 18, 36, 54, 72]
  let out = ''

  for (let i = 0; i < count; i++) {
    const x = 2 + Math.round(Math.random() * 94)
    const y = rows[Math.floor(Math.random() * rows.length)] + Math.round(Math.random() * 10)
    const size = 16 + Math.round(Math.random() * 14)
    const color = PETALS[Math.floor(Math.random() * PETALS.length)]
    const duration = 14 + Math.round(Math.random() * 10)
    const delay = Math.round(Math.random() * 20)
    out += `<i class="pet" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;--d:${duration}s;--dl:-${delay}s"><svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 1C14 5 16 10 10 19C4 10 6 5 10 1Z" fill="${color}"/></svg></i>`
  }

  return out
}

export function renderBackground(): void {
  const target = document.querySelector<HTMLElement>('[data-bg]')
  if (!target) return

  const sun = '<i class="h" style="right:-6%;top:-6%;width:760px;height:640px;background:#FFF0C8;opacity:.3"></i>'
  const leaves = target.hasAttribute('data-leaves') ? leavesHTML() : ''

  target.outerHTML = `<div class="bgx" aria-hidden="true">${sun}${leaves}${petalsHTML(34)}<i class="grain"></i></div>`
}
