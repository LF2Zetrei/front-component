import React, { ReactNode } from "react"
import { FadeIn } from "./FadeIn"

export type StaggerChildrenProps = {
  children: ReactNode
  staggerDelay?: number   // délai entre chaque enfant en ms
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  distance?: number
  className?: string
}

export const StaggerChildren = ({
    children,
    staggerDelay = 120,
    duration = 500,
    direction = 'up',
    distance = 20,
    className,
}: StaggerChildrenProps) => {
    return(
        <div className={className}>
            {React.Children.toArray(children).map((child, index) =>  (
                <FadeIn
                    key={index}
                    delay={index * staggerDelay}
                    direction={direction}
                    duration={duration}
                    distance={distance}
                >
                    {child}
                </FadeIn>
            ))}
        </div>
    )
}