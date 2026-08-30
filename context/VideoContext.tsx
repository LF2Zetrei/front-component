"use client"
import { createContext, useContext, useRef, useState, RefObject, ReactNode } from "react"

export type VideoSource = {
  src: string
  quality: string
}

export type VideoItem = {
  src: string | VideoSource[]
  poster?: string
  label?: string
}

export function resolveSource(item: VideoItem, quality: string | null): string {
  if (typeof item.src === 'string') return item.src
  const match = quality ? item.src.find((s) => s.quality === quality) : undefined
  return (match ?? item.src[0]).src
}

type VideoContextValue = {
  // État
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  isFullscreen: boolean
  playbackRate: number
  currentIndex: number
  playlist: VideoItem[]
  currentQuality: string | null     // null si single-source (pas de notion de qualité)
  availableQualities: string[]   
  

  // Actions
  play: () => void
  pause: () => void
  togglePlay: () => void
  seek: (time: number) => void
  setVolume: (v: number) => void
  toggleMute: () => void
  toggleFullscreen: () => void
  setPlaybackRate: (rate: number) => void
  next: () => void
  prev: () => void
  setCurrentTime: (t: number) => void
  setDuration: (d: number) => void
  setQuality: (quality: string) => void

  videoRef: RefObject<HTMLVideoElement | null>
}

const VideoContext = createContext<VideoContextValue | null>(null)

export function VideoProvider({ 
  children,
  playlist,
}: {
  children: ReactNode
  playlist: VideoItem[]
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [playbackRate, setPlaybackRateState] = useState(1)
  const [currentIndex, setCurrentIndex] = useState(0)
  // Mémorise le choix de qualité de l'utilisateur lié à un index précis.
  // Quand l'index change, la qualité dérivée retombe sur la première disponible
  // sans aucun effet — conforme aux règles du React Compiler.
  const [qualitySelection, setQualitySelection] = useState<{ index: number; quality: string | null }>({ index: 0, quality: null })

  const play = () => {
    videoRef.current?.play().catch(() => setIsPlaying(false))
    setIsPlaying(true)
  }

  const pause = () => {
    videoRef.current?.pause()
    setIsPlaying(false)
  }
  const togglePlay = () => {
    if (isPlaying) {
        videoRef.current?.pause()
        setIsPlaying(false)
    } else {
        videoRef.current?.play().catch(() => setIsPlaying(false))
        setIsPlaying(true)
    }
  }

  const seek = (time: number) => {
    if (videoRef.current) videoRef.current.currentTime = time
    setCurrentTime(time)
  }

  const setVolume = (v: number) => {
    if (videoRef.current) videoRef.current.volume = v
    setVolumeState(v)
  }

  const toggleMute = () => {
    if (videoRef.current) videoRef.current.muted = !isMuted
    setIsMuted(prev => !prev)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
        videoRef.current?.requestFullscreen()
    } else {
        document.exitFullscreen()
    }
    setIsFullscreen(prev => !prev)
  }

  const setPlaybackRate = (rate: number) => {
    if (videoRef.current) videoRef.current.playbackRate = rate
    setPlaybackRateState(rate)
  }

  const next = () => setCurrentIndex(i => Math.min(i + 1, playlist.length - 1))
  const prev = () => setCurrentIndex(i => Math.max(i - 1, 0))

  const currentItem = playlist[currentIndex]

  const availableQualities =
    currentItem && Array.isArray(currentItem.src)
      ? currentItem.src.map((s) => s.quality)
      : []

  // Derivation pure : si l'utilisateur a choisi une qualité pour cet index,
  // on l'utilise ; sinon on retombe sur la première disponible.
  // Aucun effet nécessaire — le reset sur changement de vidéo est gratuit.
  const currentQuality =
    qualitySelection.index === currentIndex && qualitySelection.quality !== null
      ? qualitySelection.quality
      : (availableQualities[0] ?? null)

  const setQuality = (quality: string) => {
    if (!videoRef.current || !currentItem || !Array.isArray(currentItem.src)) return
    const source = currentItem.src.find((s) => s.quality === quality)
    if (!source) return

    const time = videoRef.current.currentTime
    const wasPlaying = !videoRef.current.paused

    setQualitySelection({ index: currentIndex, quality })

    // Le changement de `src` (prop React, voir VideoPlayer) déclenche un
    // reload natif du <video>. On restaure position + lecture une fois
    // les nouvelles métadonnées chargées, pour un switch transparent.
    const restoreOnce = () => {
      if (!videoRef.current) return
      videoRef.current.currentTime = time
      if (wasPlaying) videoRef.current.play()
      videoRef.current.removeEventListener('loadedmetadata', restoreOnce)
    }
    videoRef.current.addEventListener('loadedmetadata', restoreOnce)
  }

  return (
    <VideoContext.Provider value={{
        isPlaying, currentTime, duration, volume, isMuted,
        isFullscreen, playbackRate, currentIndex, playlist,
        play, pause, togglePlay, seek, setVolume, toggleMute,
        toggleFullscreen, setPlaybackRate, next, prev,
        setCurrentTime, setDuration, videoRef, currentQuality, availableQualities, setQuality,
    }}>
        {children}
    </VideoContext.Provider>
  )
}

export function useVideo() {
  const ctx = useContext(VideoContext)
  if (!ctx) throw new Error('useVideo must be used inside <VideoProvider>')
  return ctx
}