import { useRef, useEffect } from 'react'

export function useTilt(intensity = 12) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let animFrame

    const handleMove = (e) => {
      cancelAnimationFrame(animFrame)
      animFrame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        el.style.transform = `perspective(1000px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) scale3d(1.02, 1.02, 1.02)`
        el.style.transition = 'transform 0.1s ease'
      })
    }

    const handleLeave = () => {
      cancelAnimationFrame(animFrame)
      el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)'
      el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(animFrame)
    }
  }, [intensity])

  return ref
}
