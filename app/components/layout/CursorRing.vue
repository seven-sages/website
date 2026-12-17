<script setup lang="ts">
// Replaces the pointer with a ring and an arrow while it is over an element
// marked data-cursor-open, such as an image that links somewhere.
const ring = ref<HTMLElement>()
const active = ref(false)

onMounted(() => {
  const element = ring.value

  if (!element || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return
  }

  document.documentElement.classList.add('has-cursor-ring')

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pointer = { x: 0, y: 0 }
  const position = { x: 0, y: 0 }
  let frame = 0

  const place = () => {
    element.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`
  }

  const follow = () => {
    position.x += (pointer.x - position.x) * 0.3
    position.y += (pointer.y - position.y) * 0.3
    place()

    const settled = Math.abs(pointer.x - position.x) < 0.1 && Math.abs(pointer.y - position.y) < 0.1
    frame = settled ? 0 : requestAnimationFrame(follow)
  }

  const update = (target: EventTarget | Element | null) => {
    const wasActive = active.value
    active.value = target instanceof Element && Boolean(target.closest('[data-cursor-open]'))

    // Starts at the pointer rather than flying in from where it last was.
    if (active.value && !wasActive) {
      position.x = pointer.x
      position.y = pointer.y
      place()
      return
    }

    if (reducedMotion) {
      position.x = pointer.x
      position.y = pointer.y
      place()
    } else if (!frame) {
      frame = requestAnimationFrame(follow)
    }
  }

  const onMove = (event: PointerEvent) => {
    pointer.x = event.clientX
    pointer.y = event.clientY
    update(event.target)
  }

  // Scrolling moves content under a resting pointer.
  const onScroll = () => update(document.elementFromPoint(pointer.x, pointer.y))
  const onLeave = () => {
    active.value = false
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('scroll', onScroll)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    document.documentElement.classList.remove('has-cursor-ring')
  })
})
</script>

<template>
  <span
    ref="ring"
    class="cursor-ring"
    aria-hidden="true"
  >
    <span
      class="cursor-ring__circle"
      :class="{ 'cursor-ring__circle--active': active }"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </span>
  </span>
</template>

<style scoped>
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  pointer-events: none;
  will-change: transform;
}

.cursor-ring__circle {
  display: grid;
  place-items: center;
  width: clamp(5.5rem, 8vw, 8.5rem);
  aspect-ratio: 1;
  border: 1.5px solid;
  border-radius: 50%;
  color: #fff;
  filter: drop-shadow(0 0 0.75rem rgb(0 0 0 / 0.25));
  opacity: 0;
  transform: translate(-50%, -50%) scale(0);
  transition:
    transform 400ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 200ms ease-out;
}

.cursor-ring__circle--active {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.cursor-ring__circle svg {
  width: 40%;
  height: 40%;
  stroke-width: 1.5px;
}

.cursor-ring__circle path {
  vector-effect: non-scaling-stroke;
}

@media (prefers-reduced-motion: reduce) {
  .cursor-ring__circle {
    transition: opacity 150ms linear;
  }
}
</style>
