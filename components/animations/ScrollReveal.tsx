import { ReactNode, useEffect, useRef, useState } from "react"

export type ScrollRevealProps = {
    children: ReactNode,
    direction?: 'up' | 'down' | 'left' | 'right',
    duration?: number, //ms
    delay?: number, //number (optional)
    distance?: number, //how it scroll in px
    threshold?: number, //% visibility before it starts
    className?: string //wrapper
}

export const ScrollReveal = ({
    children,
    direction = 'up',
    duration = 600,
    delay = 0,
    distance = 40,
    threshold = 0.1,
    className
    }: ScrollRevealProps
) =>  {
    const ref = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting === true) {
                    setIsVisible(true);
                }
            },
            {threshold: threshold}
        )

        if (ref.current && !isVisible) {
            observer.observe(ref.current)
        }

        return () => {
            observer.disconnect();
        }
    }, [])

    const transform = () => {
        switch (direction) {
            case 'up': {
                return `translateY(${distance}px)`
            }
            case 'down': {
                return `translateY(-${distance}px)`
            }
            case 'left': {
                return  `translateX(${distance}px)`
            }
            case 'right': {
                return `translateX(-${distance}px)`
            }
        } 
    }

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'none' : transform(),
                transition: `opacity ${duration}ms ease, transform ${duration}ms ease`,
                transitionDelay: `${delay}ms`,
            }}
            >
            {children}
        </div>
    )
}