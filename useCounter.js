import { useRef, useState, useEffect } from 'react'

/**
 * Animates a number from 0 → target whenever the element enters the viewport.
 * Re-fires every time (IntersectionObserver threshold 0.3, with reset on leave).
 */
export default function useCounter(target, duration = 1600) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const animate = () => {
      const start = performance.now()
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3) // ease-out-cubic
        setCount(Math.round(eased * target))
        if (progress < 1) rafRef.current = requestAnimationFrame(step)
      }
      rafRef.current = requestAnimationFrame(step)
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (rafRef.current) cancelAnimationFrame(rafRef.current)
          animate()
        } else {
          if (rafRef.current) cancelAnimationFrame(rafRef.current)
          setCount(0) // reset so it re-animates next time
        }
      },
      { threshold: 0.3 }
    )

    obs.observe(el)
    return () => { obs.disconnect(); if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [target, duration])

  return { ref, count }
}
