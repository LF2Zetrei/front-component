import { useEffect, useState } from "react"

export type TypeWriterProps = {
    text: string
    speed?: number        // délai entre chaque lettre en ms
    direction?: 'left' | 'right'
    className?: string
}

export const TypeWriter = ({
    text,
    speed = 1000,
    direction = 'left',
    className,
}: TypeWriterProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const parsedtext = direction === 'right' 
        ? currentIndex === 0 ? '' : text.slice(-currentIndex)
        : text.slice(0, currentIndex)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prev => {
                if (prev >= text.length) {
                clearInterval(interval)
                return prev
                }
                return prev + 1
            })
        }, speed)
        return () => clearInterval(interval);
    }, [speed, text])

    return (
        <div className={className}>
            {parsedtext}
        </div>
    )
    
}
