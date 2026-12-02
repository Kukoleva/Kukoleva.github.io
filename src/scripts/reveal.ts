// Появление элементов при скролле (IntersectionObserver).
// Добавляет класс `.is-visible` на `[data-reveal]` и `.reveal` при пересечении 15% вьюпорта.
// Stagger — через атрибут data-reveal-delay (мс).

let observer: IntersectionObserver | null = null

type RevealEl = HTMLElement & { dataset: { revealDelay?: string } }

export function initReveal(): void {
  if (typeof document === 'undefined') return

  const targets = document.querySelectorAll<HTMLElement>(
    '[data-reveal]:not(.is-visible), .reveal:not(.is-visible)',
  )

  // Без IntersectionObserver — показываем всё сразу (никуда не «пропадает»)
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'))
    return
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as RevealEl
          const delay = el.dataset.revealDelay
          if (delay) el.style.transitionDelay = `${Number(delay)}ms`
          el.classList.add('is-visible')
          observer?.unobserve(el)
        }
      },
      { threshold: 0.15 },
    )
  }

  targets.forEach((el) => {
    if (!el.dataset.revealDelay) el.style.transitionDelay = ''
    observer!.observe(el)
  })
}