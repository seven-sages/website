// Fades page content in as it scrolls into view. Content already on screen when
// it appears stays as it is, so nothing flashes on load or navigation. Add
// data-scroll-reveal to opt an element in, data-scroll-reveal-ignore to opt a
// subtree out.
const REVEAL_SELECTOR = [
  'main :where(section, article, header, form, figure, table, blockquote, img, h1, h2, h3, h4, h5, p, li, dt, dd)',
  '[data-scroll-reveal]'
].join(', ')

const FADE_IN: KeyframeAnimationOptions = {
  duration: 1300,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return
    }

    document.documentElement.classList.add('has-scroll-reveal')

    const pending = new Set<HTMLElement>()

    const reveal = (element: HTMLElement, animate: boolean) => {
      observer.unobserve(element)
      pending.delete(element)
      element.dataset.scrollRevealed = 'true'

      if (animate) {
        element.animate({ opacity: [0, 1] }, FADE_IN)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement, true)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    // A fast scroll or an anchor link can skip past content without it ever
    // intersecting, which would leave it hidden above the viewport.
    let frame = 0
    window.addEventListener('scroll', () => {
      if (frame || !pending.size) {
        return
      }

      frame = requestAnimationFrame(() => {
        frame = 0
        pending.forEach((element) => {
          if (!element.isConnected || element.getBoundingClientRect().bottom < 0) {
            reveal(element, false)
          }
        })
      })
    }, { passive: true })

    const track = (element: HTMLElement) => {
      if (element.dataset.scrollRevealObserved === 'true') {
        return
      }

      if (!element.matches('[data-scroll-reveal]') && element.closest('[data-scroll-reveal-ignore]')) {
        return
      }

      element.dataset.scrollRevealObserved = 'true'

      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.dataset.scrollRevealed = 'true'
        return
      }

      pending.add(element)
      observer.observe(element)
    }

    const scan = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches(REVEAL_SELECTOR)) {
        track(root)
      }

      root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(track)
    }

    scan(document)

    // Picks up the content of pages opened later.
    new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            scan(node)
          }
        })
      }
    }).observe(document.body, { childList: true, subtree: true })
  })
})
