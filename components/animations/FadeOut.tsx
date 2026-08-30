import { ReactNode } from "react"

export type FadeOutProps = {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  duration?: number
  delay?: number
  distance?: number
  visible?: boolean
  className?: string
}

export const FadeOut = ({
    children,
    direction = 'none',
    duration = 600,
    delay = 0,
    distance = 40,
    visible = true,
    className,
}: FadeOutProps) => {
    const getTransform = () => {
        switch (direction) {
            case 'up':    return `translateY(-${distance}px)`
            case 'down':  return `translateY(${distance}px)`
            case 'left':  return `translateX(-${distance}px)`
            case 'right': return `translateX(${distance}px)`
            case 'none':  return 'none'
        }
    }

    return (
        <div
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : getTransform(),
                transition: `opacity ${duration}ms ease, transform ${duration}ms ease`,
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </div>
    )
}