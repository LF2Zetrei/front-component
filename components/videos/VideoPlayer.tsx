// components/video/VideoPlayer.tsx
"use client"
import { VideoProvider, VideoItem, useVideo, resolveSource } from "@/context/VideoContext"
import { CSSProperties, ReactNode, useEffect } from "react"

export type VideoPlayerProps = {
  playlist: VideoItem | VideoItem[]
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
  volume?: number
  // Affiche/masque les contrôles custom (children) sans les démonter.
  // Par défaut true — n'a d'effet que si des children sont fournis.
  showControls?: boolean
  nativeControls?: boolean
  width?: number | string
  height?: number | string
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

function VideoPlayerInner({
  autoPlay,
  loop,
  muted,
  volume,
  showControls = true,
  nativeControls,
  children,
  width,
  height,
  className,
  style,
}: Omit<VideoPlayerProps, 'playlist'>) {
  const { videoRef, currentIndex, playlist, next, pause, isPlaying, setCurrentTime, setDuration, setVolume, currentQuality } = useVideo()
  const currentVideo = playlist[currentIndex]
  const effectiveSrc = resolveSource(currentVideo, currentQuality)

  // Synchronise le volume initial/contrôlé avec l'élément <video> réel.
  // volume n'est pas un attribut HTML applicable directement en JSX
  // contrôlé — il doit passer par l'API impérative de la vidéo.
  useEffect(() => {
    if (volume !== undefined) setVolume(volume)
  }, [volume, setVolume])

  return (
    <div style={{ position: 'relative', width, height, ...style }} className={className}>
      <video
        key={effectiveSrc}
        ref={videoRef}
        src={effectiveSrc}
        poster={currentVideo.poster}
        autoPlay={autoPlay || isPlaying}
        loop={loop}
        muted={muted}
        controls={nativeControls}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          if (currentIndex < playlist.length - 1) {
            next()
          } else {
            pause()
          }
        }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {showControls && children}
    </div>
  )
}

export const VideoPlayer = ({ playlist, ...rest }: VideoPlayerProps) => {
  const normalizedPlaylist = Array.isArray(playlist) ? playlist : [playlist]
  return (
    <VideoProvider playlist={normalizedPlaylist}>
      <VideoPlayerInner {...rest} />
    </VideoProvider>
  )
}