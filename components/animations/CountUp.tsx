import React, { useEffect, useState } from "react"
import { FadeIn } from "./FadeIn"

export type CountUpProps = {
    start?: number
    target: number
    duration?: number
    direction?: 'up' | 'down' | 'left' | 'right' | 'none'
    className?: string
}

export const CountUp = ({
    start = 0,
    target,
    duration = 400,
    direction = 'up',
    className,
}: CountUpProps) => {

    const [count, setCount] = useState(start)

    useEffect(() => {
        const frames = duration / (1000 / 60)
        const increment = (target - start) / frames
        let current = start

        const animate = () => {
            current += increment
            if (current < target) {
                setCount(current)
                raf = requestAnimationFrame(animate)
            } else {
                setCount(target)
            }
        }

        let raf = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(raf)
    }, [start, target, duration])

    return (
        <FadeIn direction={direction} duration={duration} className={className}>
        <div>{Math.round(count)}</div>
        </FadeIn>
    )
}