import React, { ReactNode, useEffect, useRef, useState } from "react"

export type CarouselProps = {
  children: ReactNode
  autoPlay?: boolean
  autoPlayInterval?: number
  showButtons?: boolean
  showDots?: boolean
  swipe?: boolean
  infinite?: boolean
  duration?: number
  className?: string
}

export const Carousel = ({
    children,
    autoPlay = true,
    autoPlayInterval = 5000,
    showButtons = false,
    showDots = true,
    swipe = false,
    infinite = true,
    duration = 40,
    className,
}: CarouselProps) => {
    const items = React.Children.toArray(children);
    const [currentIndex, setCurrentIndex] = useState(0);
    const isDragging = useRef(false);
    const startX = useRef(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!swipe) return;
        isDragging.current = true;
        startX.current = e.clientX;
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current) return;
        const distance = e.clientX - startX.current;
        if (distance > 50) {
            goPrev();
            startX.current = e.clientX;
        } else if (distance < -50) {
            goNext();
            startX.current = e.clientX;
        }
    }

    const handleMouseUp = () => {
        isDragging.current = false;
    }

    const goNext = () => {
        setCurrentIndex(prev => {
            const isLast = prev === items.length - 1;
            if (infinite) {
                return isLast ? 0 : prev + 1;
            } else {
                return isLast ? prev : prev + 1;
            }
        });
    }

    const goPrev = () => {
        setCurrentIndex(prev => {
            const isFirst = prev === 0;
            if (infinite) {
                return isFirst ? items.length - 1 : prev - 1;
            } else {
                return isFirst ? prev : prev - 1;
            }
        });
    }

    useEffect(() => {
        if (!autoPlay) return;
        const interval = setInterval(goNext, autoPlayInterval);
        return () => clearInterval(interval);
    }, [autoPlay, autoPlayInterval])

    return (
        <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={className}
            style={{ userSelect: "none", transition: `all ${duration}ms` }}
        >   <div style={{ transition: `opacity ${duration}ms ease` }}>
                {items[currentIndex]}
            </div>

            {showButtons && (
                <>
                    <button onClick={goPrev}>Prev</button>
                    <button onClick={goNext}>Next</button>
                </>
            )}

            {showDots && items.map((_, index) => (
                <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={index === currentIndex ? "opacity-100" : "opacity-50"}
                />
            ))}
        </div>
    )
}
