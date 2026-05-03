import { useRef, useEffect } from 'react'

export function useMagneticButton(strength = 0.35) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let animFrame

    const handleMove = (e) => {
      cancelAnimationFrame(animFrame)
      animFrame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) * strength
        const y = (e.clientY - rect.top - rect.height / 2) * strength
        el.style.transform = `translate(${x}px, ${y}px)`
        el.style.transition = 'transform 0.15s ease'
      })
    }

    const handleLeave = () => {
      cancelAnimationFrame(animFrame)
      el.style.transform = 'translate(0, 0)'
      el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(animFrame)
    }
  }, [strength])

  return ref
}
