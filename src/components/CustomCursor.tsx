import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { Personality } from '../types'

interface Props {
  personality: Personality
}

export function CustomCursor({ personality }: Props) {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 500, damping: 35 })
  const springY = useSpring(y, { stiffness: 500, damping: 35 })

  const isEngineer = personality === 'engineer'
  const isMusician = personality === 'musician'
  const color = isEngineer ? '#6366f1' : isMusician ? '#d4a574' : '#a855f7'

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setHovering(!!target.closest('a, button, [data-cursor="hover"]'))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousemove', onOver)
    document.body.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', onOver)
      document.body.removeEventListener('mouseleave', onLeave)
    }
  }, [x, y])

  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
    return null
  }

  return (
    <>
      <motion.div
        className="custom-cursor custom-cursor--dot"
        style={{
          left: springX,
          top: springY,
          backgroundColor: color,
          opacity: visible ? 1 : 0,
          scale: hovering ? 0.5 : 1,
        }}
      />
      <motion.div
        className="custom-cursor custom-cursor--ring"
        style={{
          left: springX,
          top: springY,
          borderColor: color,
          opacity: visible ? (hovering ? 0.9 : 0.5) : 0,
          scale: hovering ? 2 : 1,
        }}
      />
      <style>{`
        .custom-cursor {
          position: fixed;
          pointer-events: none;
          z-index: 99999;
          transform: translate(-50%, -50%);
          mix-blend-mode: difference;
        }
        .custom-cursor--dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .custom-cursor--ring {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid;
          transition: border-color 0.6s ease;
        }
      `}</style>
    </>
  )
}
