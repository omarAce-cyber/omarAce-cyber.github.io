import { useEffect, useState } from 'react'
import { worlds, type WorldId } from '../data/worlds'

export function useActiveWorld(): WorldId {
  const [active, setActive] = useState<WorldId>('about')

  useEffect(() => {
    let frame = 0
    const compute = () => {
      const marker = window.innerHeight * 0.42
      let current: WorldId = 'about'
      for (const world of worlds) {
        const element = document.getElementById(world.id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= marker) current = world.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        compute()
      })
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return active
}
