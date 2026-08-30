// components/video/VideoTime.tsx
'use client'

import { useVideo } from "@/context/VideoContext"
import { SStoMSS } from "@/lib/time"

export type VideoTimeProps = {
    className: string
}

export const VideoTime= ({
    className
}: VideoTimeProps) => {
    const { currentTime, duration } = useVideo()

    return (
        <span className={className} style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13 }}>
            {SStoMSS(currentTime)} / {SStoMSS(duration)}
        </span>
    )
}

