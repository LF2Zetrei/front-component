import { ReactNode, useEffect, useRef, useState } from "react"

export type InfiniteScrollProps = {
    children: ReactNode
    direction?: 'vertical' | 'horizontal'
    speed?: number
    pauseOnHover?: boolean
    gap?: number
    className?: string
}

export const InfiniteScroll = ({
    children,
    direction = 'horizontal',
    speed = 400,
    pauseOnHover = false, 
    gap = 15,
    className,
}: InfiniteScrollProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const copy1Ref = useRef<HTMLDivElement>(null);
    const positionRef = useRef(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!copy1Ref.current) return
        const threshold = direction === 'horizontal'
            ? copy1Ref.current.offsetWidth + gap
            : copy1Ref.current.offsetHeight + gap

        let raf: number

        const animate = () => {
            if (isPaused) {
                raf = requestAnimationFrame(animate)
                return
            }

            positionRef.current += speed / 60

            if (containerRef.current) {
                containerRef.current.style.transform = direction === 'horizontal'
                    ? `translateX(-${positionRef.current}px)`
                    : `translateY(-${positionRef.current}px)`

                if (positionRef.current >= threshold) {
                    positionRef.current -= threshold
                }
            }

            raf = requestAnimationFrame(animate)
        }
        raf = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(raf)
    }, [direction, speed, isPaused, gap])

    return (
        <div 
            style={{ overflow: 'hidden' }} 
            className={className}
            onMouseEnter={() => pauseOnHover && setIsPaused(true)}
            onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        >
            <div 
                ref = {containerRef}
                style={{
                    display: 'flex',
                    flexDirection: direction === 'horizontal' ? 'row' : 'column',
                    gap: `${gap}px`,
                }}
            >
                <div
                    ref={copy1Ref}
                    style={{
                        display: 'flex',
                        flexDirection: direction === 'horizontal' ? 'row' : 'column',
                        gap: `${gap}px`,
                    }}
                >
                    {children}
                </div>
                <div style={{
                    display: 'flex',
                    flexDirection: direction === 'horizontal' ? 'row' : 'column',
                    gap: `${gap}px`,
                }}>
                    {children}
                </div>
            </div>
        </div>
    )
}