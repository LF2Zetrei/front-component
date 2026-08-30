import { ReactNode, useEffect, useRef } from "react";

export type ParallaxProps = {
    children: ReactNode,
    factor?: number,
    direction?: 'vertical' | 'horizontal'
    className?: string
}

export const Parallax = ({
    children,
    factor = 0.5,
    direction = 'vertical',
    className,
}: ParallaxProps) => {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const naturalTopAbs = el.getBoundingClientRect().top + window.scrollY
        const elHeight = el.offsetHeight
        const viewportHeight = window.innerHeight

        let ticking = false

        const handleScroll = () => {
            if (ticking) return
            ticking = true
            requestAnimationFrame(() => {
                const offset = -(naturalTopAbs - window.scrollY + elHeight / 2 - viewportHeight / 2) * factor
                el.style.transform = direction === 'vertical'
                    ? `translateY(${offset}px)`
                    : `translateX(${offset}px)`
                ticking = false
            })
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [factor, direction])

    return (
        <div ref = {ref} className={className}>
            {children}
        </div>
    )
}