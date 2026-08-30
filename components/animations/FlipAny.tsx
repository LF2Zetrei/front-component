// components/ui/FlipAny.tsx
"use client"

import { ReactNode, useState } from "react"

export type FlipAnyProps = {
  front: ReactNode
  back: ReactNode
  direction?: 'horizontal' | 'vertical'
  duration?: number      // ms
  width?: number | string
  height?: number | string
  className?: string
}

export const FlipAny = ({
  front,
  back,
  direction = 'horizontal',
  duration = 600,
  width = '100%',
  height = '100%',
  className,
}: FlipAnyProps) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const fadeMs = 100
  const fadeMid = duration / 2 - fadeMs / 2

  const rotation = direction === 'horizontal' ? 'rotateY' : 'rotateX'

  const getRotation = () => {
    if (isFlipped) return `${rotation}(180deg)`
    if (isHovered) return `${rotation}(15deg)`
    return `${rotation}(0deg)`
  }

  return (
    <div style={{
      width, height,
      perspective: '900px',
      WebkitPerspective: '900px',
      cursor: 'pointer',
    }}
    className={`catbut-flip ${className ?? ''}`}
    onClick={() => setIsFlipped(f => !f)}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{
        width: '100%', height: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
        WebkitTransformStyle: 'preserve-3d',
        transition: `transform ${duration}ms ease`,
        transform: getRotation()
      }}>
        {/* Front */}
            <div style={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            opacity: isFlipped ? 0 : 1,
            transition: `opacity ${fadeMs}ms ease ${fadeMid}ms`,
            }}>
                {front}
            </div>

            {/* Back */}
            <div style={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: `${rotation}(180deg)`,
            opacity: isFlipped ? 1 : 0,
            transition: `opacity ${fadeMs}ms ease ${fadeMid}ms`,
            }}>
                {back}
            </div>
      </div>
    </div>
  )
}