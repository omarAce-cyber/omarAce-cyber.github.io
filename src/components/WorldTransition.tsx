import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { worldById, type WorldId } from '../data/worlds'
import { prefersReducedMotion } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

type Cut = 'about-skills' | 'skills-projects' | 'projects-experience' | 'experience-education' | 'education-contact'

interface Props {
  cut: Cut
  from: WorldId
  to: WorldId
}

function Shapes({ cut }: { cut: Cut }) {
  switch (cut) {
    case 'about-skills':
      return (
        <>
          <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-1 px-4">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                data-anim="panel"
                className="h-16 flex-1 rounded-sm md:h-24"
                style={{ background: '#122033' }}
              />
            ))}
          </div>
          <div className="absolute inset-x-6 top-1/2 flex -translate-y-1/2 justify-center gap-3 md:inset-x-16">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                data-anim="paper"
                className="h-10 flex-1"
                style={{ background: '#FFFDF6', border: '1px solid rgba(37,35,30,0.18)' }}
              />
            ))}
          </div>
          <div
            data-anim="marker"
            className="absolute bottom-8 left-1/2 h-[3px] w-40 -translate-x-1/2 origin-left"
            style={{ background: '#A72F20' }}
          />
        </>
      )
    case 'skills-projects':
      return (
        <>
          <div
            className="absolute inset-0"
            data-anim="graphite"
            style={{ background: 'linear-gradient(to bottom, rgba(11,11,11,0) 0%, rgba(11,11,11,0.7) 52%, #0B0B0B 100%)' }}
          />
          <div className="absolute inset-x-0 top-0 h-full opacity-40 tech-grid" />
          <div className="absolute inset-x-8 top-1/2 flex -translate-y-1/2 gap-3 md:inset-x-24">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                data-anim="paper"
                className="h-14 flex-1"
                style={{ background: '#F8F4E8', transformOrigin: 'top center' }}
              />
            ))}
          </div>
          <div
            data-anim="scan"
            className="absolute left-0 top-1/2 h-[2px] w-full origin-left"
            style={{ background: '#E50914' }}
          />
        </>
      )
    case 'projects-experience':
      return (
        <>
          <div className="absolute inset-0 tech-grid opacity-30" data-anim="grid" />
          <div
            data-anim="beam"
            className="absolute left-1/2 top-0 h-full w-[2px] origin-top -translate-x-1/2"
            style={{ background: '#E50914' }}
          />
          <div className="absolute inset-x-10 top-1/2 flex -translate-y-1/2 justify-between md:inset-x-32">
            {[0, 1, 2, 3].map((index) => (
              <div
                key={index}
                data-anim="column"
                className="h-20 w-px md:h-28"
                style={{ background: 'rgba(255,255,255,0.18)' }}
              />
            ))}
          </div>
          <div
            data-anim="spine"
            className="absolute left-1/2 top-0 h-full w-[2px] origin-top -translate-x-1/2"
            style={{ background: '#365D75' }}
          />
          <div
            data-anim="node"
            className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: '#12324B' }}
          />
        </>
      )
    case 'experience-education':
      return (
        <>
          <div
            data-anim="mark"
            className="absolute left-1/2 top-6 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
            style={{ background: '#365D75' }}
          />
          <div
            data-anim="sheet"
            className="absolute inset-x-10 top-1/2 h-20 -translate-y-1/2 md:inset-x-32"
            style={{ background: '#FBF5E6', border: '1px solid rgba(48,41,77,0.14)' }}
          />
          <div
            data-anim="tab"
            className="absolute left-12 top-1/2 h-5 w-32 -translate-y-[calc(50%+40px)] rounded-t-md md:left-32"
            style={{ background: '#D9CBF5', border: '1px solid rgba(48,41,77,0.18)', borderBottom: 'none' }}
          />
        </>
      )
    case 'education-contact':
    default:
      return (
        <>
          <div
            data-anim="folder"
            className="absolute inset-x-12 top-1/2 h-24 -translate-y-1/2 origin-bottom md:inset-x-32"
            style={{ background: '#D9CBF5', border: '1px solid rgba(48,41,77,0.18)' }}
          />
          <div
            data-anim="warm"
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(255,246,236,0) 0%, rgba(255,246,236,0.85) 50%, #FFF6EC 100%)' }}
          />
          <div
            data-anim="bubble"
            className="absolute left-1/2 top-1/2 h-16 w-44 -translate-x-1/2 -translate-y-1/2"
            style={{ background: '#FFDDCE', border: '1.5px solid #913D34' }}
          />
        </>
      )
  }
}

export function WorldTransition({ cut, from, to }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-anim="${name}"]`, root)

    if (prefersReducedMotion()) {
      gsap.set(q('paper'), { autoAlpha: 0 })
      gsap.set(q('graphite'), { autoAlpha: 1 })
      gsap.set(q('warm'), { autoAlpha: 1 })
      return
    }

    const timeline = gsap.timeline({ paused: true })

    switch (cut) {
      case 'about-skills': {
        gsap.set(q('paper'), { yPercent: 30, autoAlpha: 0 })
        gsap.set(q('marker'), { scaleX: 0 })
        timeline
          .to(q('panel'), { x: (index: number) => [-46, 0, 46][index] ?? 0, duration: 0.14, ease: 'power2.out', stagger: 0.02 })
          .to(q('paper'), { yPercent: 0, autoAlpha: 1, duration: 0.2, ease: 'power2.out', stagger: 0.03 }, 0.14)
          .to(q('panel'), { autoAlpha: 0, duration: 0.18 }, 0.3)
          .to(q('marker'), { scaleX: 1, duration: 0.18, ease: 'power2.inOut' }, 0.34)
        break
      }
      case 'skills-projects': {
        gsap.set(q('graphite'), { autoAlpha: 0 })
        gsap.set(q('scan'), { scaleX: 0 })
        gsap.set(q('paper'), { rotateX: 0 })
        timeline
          .to(q('paper'), { rotateX: 78, autoAlpha: 0, duration: 0.17, ease: 'power2.in', stagger: 0.02 })
          .to(q('graphite'), { autoAlpha: 1, duration: 0.29 }, 0.17)
          .to(q('scan'), { scaleX: 1, duration: 0.22, ease: 'power2.inOut' }, 0.17)
          .to(q('scan'), { autoAlpha: 0, duration: 0.2 }, 0.46)
        break
      }
      case 'projects-experience': {
        gsap.set(q('spine'), { scaleY: 0 })
        gsap.set(q('beam'), { scaleY: 1 })
        gsap.set(q('node'), { scale: 0 })
        timeline
          .to(q('beam'), { scaleY: 0.52, duration: 0.14, ease: 'power2.out' })
          .to(q('column'), { autoAlpha: 0, duration: 0.24, stagger: 0.02 }, 0.14)
          .to(q('spine'), { scaleY: 1, duration: 0.24, ease: 'power2.inOut' }, 0.14)
          .to(q('node'), { scale: 1, duration: 0.18, ease: 'back.out(2)' }, 0.38)
        break
      }
      case 'experience-education': {
        gsap.set(q('tab'), { y: 20, autoAlpha: 0 })
        gsap.set(q('sheet'), { x: -28, autoAlpha: 0 })
        timeline
          .to(q('sheet'), { x: 0, autoAlpha: 1, duration: 0.21, ease: 'power2.out' })
          .to(q('tab'), { y: 0, autoAlpha: 1, duration: 0.15, ease: 'power2.out' }, 0.21)
        break
      }
      case 'education-contact':
      default: {
        gsap.set(q('warm'), { autoAlpha: 0 })
        gsap.set(q('bubble'), { scale: 0.4, borderRadius: 4 })
        timeline
          .to(q('folder'), { scaleY: 0.08, duration: 0.13, ease: 'power2.in' })
          .to(q('warm'), { autoAlpha: 1, duration: 0.22 }, 0.13)
          .to(q('bubble'), { scale: 1, borderRadius: 20, duration: 0.15, ease: 'power2.out' }, 0.35)
        break
      }
    }

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top 88%',
      once: true,
      onEnter: () => timeline.play(),
    })

    return () => {
      trigger.kill()
      timeline.kill()
    }
  }, [cut])

  const fromWorld = worldById(from)
  const toWorld = worldById(to)

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="relative h-[140px] w-full overflow-hidden md:h-[200px]"
      style={{ background: `linear-gradient(to bottom, ${fromWorld.bg} 0%, ${fromWorld.bg} 48%, ${toWorld.bg} 52%, ${toWorld.bg} 100%)` }}
    >
      <Shapes cut={cut} />
    </div>
  )
}
