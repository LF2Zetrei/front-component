import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react"

export type ScrollContainerProps = {
    children: ReactNode,
    direction?: 'horizontal' | 'vertical',
    auto?: boolean,
    speed?: number,
    pauseOnHover?: boolean,
    className?: string,
    style?: CSSProperties,
}

export const ScrollContainer = ({
    children,
    direction = 'vertical',
    auto = false,
    speed = 400,
    pauseOnHover = false,
    className,
    style,
}: ScrollContainerProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!auto) return
        let position = 0;

        const animate = () => {
            if (!containerRef.current) return;

            if (isPaused) {
                raf = requestAnimationFrame(animate)
                return 
            }

            position += speed / 60;

            if (direction === 'horizontal') {
                containerRef.current.scrollLeft = position
            } else {
                containerRef.current.scrollTop = position
            }

            const max = direction === 'horizontal'
                ? containerRef.current.scrollWidth - containerRef.current.clientWidth
                : containerRef.current.scrollHeight - containerRef.current.clientHeight

            if (position >= max) {
                position = 0
            }

            raf = requestAnimationFrame(animate)
        }

        let raf = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(raf) 
    }, [auto, direction, speed, isPaused])

    return (
        <div
            style={{
                overflow: 'hidden',
                height: '100%',
                width: '100%',
                ...style,
            }}
            className={className}
        >
            <div
                ref = {containerRef}
                style={{
                    overflowX: direction === 'horizontal' ? 'auto' : 'hidden',
                    overflowY: direction === 'vertical' ? 'auto' : 'hidden',
                    whiteSpace: direction === 'horizontal' ? 'nowrap' : 'normal',
                    height: '100%',
                    width: '100%',
                }}
                onMouseEnter={() => pauseOnHover && setIsPaused(true)}
                onMouseLeave={() => pauseOnHover && setIsPaused(false)}
            >
                {children}
            </div>
        </div>
    )
}