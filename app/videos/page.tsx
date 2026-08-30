'use client'

import { Button } from "@/components/buttons/Button"
import { useTheme } from "@/context/ThemeContext"
import { VideoPlayer } from "@/components/videos/VideoPlayer"
import { VideoPlayPause } from "@/components/videos/VideoPlayPause"
import { VideoMute } from "@/components/videos/VideoMute"
import { VideoVolume } from "@/components/videos/VideoVolume"
import { VideoProgressBar } from "@/components/videos/VideoProgressBar"
import { VideoTime } from "@/components/videos/VideoTime"
import { VideoSpeed } from "@/components/videos/VideoSpeed"
import { VideoNext } from "@/components/videos/VideoNext"
import { VideoPrev } from "@/components/videos/VideoPrev"
import { VideoFullscreen } from "@/components/videos/VideoFullScreen"
import { VideoQuality } from "@/components/videos/VideoQuality"
import type { VideoItem, VideoSource } from "@/context/VideoContext"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
}

const QUALITY_SOURCES: VideoSource[] = [
  { quality: "480p",  src: "https://www.w3schools.com/html/movie.mp4" },
  { quality: "720p",  src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" },
  { quality: "1080p", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4" },
]

const MULTI_QUALITY_PLAYLIST: VideoItem[] = [
  { src: QUALITY_SOURCES, label: "Demo multi-qualité" },
  { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", label: "Single source (qualité masquée)" },
]

const PLAYLIST: VideoItem[] = [
  {
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    label: "Flower",
  },
  {
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    label: "Friday",
  },
  {
    src: "https://www.w3schools.com/html/movie.mp4",
    label: "Movie",
  },
]

function SectionTitle({ file, children }: { file: string; children: string }) {
  return (
    <div style={{ marginBottom: 24, marginTop: 64 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
        {file}
      </p>
      <h2 style={{ fontSize: 22, fontWeight: 500, color: C.tx, margin: 0 }}>{children}</h2>
      <div style={{ height: 1, background: `linear-gradient(90deg, ${C.purple}55, transparent)`, marginTop: 10 }} />
    </div>
  )
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 12, color: C.txm, marginBottom: 12, marginTop: 20, fontFamily: "ui-monospace, monospace" }}>
      {children}
    </p>
  )
}

const controlsBar: React.CSSProperties = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 12px',
  background: 'linear-gradient(transparent, rgba(0,0,0,.75))',
}

export default function VideosTestPage() {
  const { themeName, setThemeName } = useTheme()

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.tx, fontFamily: "system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{
        background: C.bg2,
        borderBottom: `1px solid ${C.brd}`,
        padding: "18px 48px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}>
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Videos</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          VideoPlayer · PlayPause · Mute · Volume · Progress · Time · Speed · Next · Prev · Fullscreen
        </span>
        <Button
          variant="outline"
          size="sm"
          icon="Sun"
          onClick={() => setThemeName(themeName === 'dark' ? 'light' : 'dark')}
        >
          {themeName === 'dark' ? 'Light' : 'Dark'}
        </Button>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 32px 120px" }}>

        {/* ── PLAYER COMPLET ───────────────────────────────── */}
        <SectionTitle file="VideoPlayer.tsx + tous les contrôles">Player complet — playlist 3 vidéos</SectionTitle>
        <Sub>VideoPlayer + VideoPlayPause + VideoPrev + VideoNext + VideoMute + VideoVolume + VideoProgressBar + VideoTime + VideoSpeed + VideoFullscreen</Sub>

        <VideoPlayer playlist={PLAYLIST} width="100%" height={480}>
          <div style={controlsBar}>
            <VideoPrev size="sm" />
            <VideoPlayPause size="sm" />
            <VideoNext size="sm" />
            <VideoMute size="sm" />
            <VideoVolume width={80} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <VideoProgressBar />
              <VideoTime className="" />
            </div>
            <VideoSpeed />
            <VideoFullscreen size="sm" />
          </div>
        </VideoPlayer>

        {/* ── PLAYER MINIMALISTE ──────────────────────────── */}
        <SectionTitle file="VideoPlayer.tsx">Player minimaliste — contrôles natifs</SectionTitle>
        <Sub>nativeControls={true} — utilise les contrôles du navigateur, sans children</Sub>

        <VideoPlayer
          playlist={PLAYLIST[0]}
          nativeControls
          width="100%"
          height={300}
        />

        {/* ── PLAYER MUTED AUTOPLAY ────────────────────────── */}
        <SectionTitle file="VideoPlayer.tsx">AutoPlay + Muted + Loop</SectionTitle>
        <Sub>autoPlay muted loop — lecture silencieuse en boucle (cas bannière / hero)</Sub>

        <VideoPlayer
          playlist={PLAYLIST[2]}
          autoPlay
          muted
          loop
          width="100%"
          height={200}
        >
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,.3)',
          }}>
            <span style={{ color: '#fff', fontSize: 22, fontWeight: 600, textShadow: '0 2px 8px rgba(0,0,0,.5)' }}>
              Bannière Hero
            </span>
          </div>
        </VideoPlayer>

        {/* ── CONTRÔLES ISOLÉS ────────────────────────────── */}
        <SectionTitle file="VideoPlayPause · VideoMute · VideoNext · VideoPrev">Contrôles boutons isolés</SectionTitle>
        <Sub>Chaque bouton de contrôle affiché dans un player dédié — variants &amp; tailles</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              VideoPlayPause — variants
            </p>
            <VideoPlayer playlist={PLAYLIST[0]}>
              <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <VideoPlayPause variant="primary" size="sm" />
                <VideoPlayPause variant="secondary" size="sm" />
                <VideoPlayPause variant="ghost" size="sm" />
                <VideoPlayPause variant="outline" size="sm" />
              </div>
            </VideoPlayer>
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              VideoPlayPause — tailles
            </p>
            <VideoPlayer playlist={PLAYLIST[0]}>
              <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                <VideoPlayPause size="sm" />
                <VideoPlayPause size="md" />
                <VideoPlayPause size="lg" />
              </div>
            </VideoPlayer>
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              VideoMute — variants
            </p>
            <VideoPlayer playlist={PLAYLIST[0]} muted>
              <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8 }}>
                <VideoMute variant="primary" size="sm" />
                <VideoMute variant="ghost" size="sm" />
                <VideoMute variant="outline" size="sm" />
              </div>
            </VideoPlayer>
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              VideoNext / VideoPrev — playlist 3 items
            </p>
            <VideoPlayer playlist={PLAYLIST}>
              <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                <VideoPrev size="sm" />
                <VideoPlayPause size="sm" />
                <VideoNext size="sm" />
              </div>
            </VideoPlayer>
          </div>

        </div>

        {/* ── PROGRESS + TIME ─────────────────────────────── */}
        <SectionTitle file="VideoProgressBar.tsx · VideoTime.tsx">Barre de progression &amp; temps</SectionTitle>
        <Sub>VideoProgressBar (cliquable) + VideoTime — affichage currentTime / duration</Sub>

        <VideoPlayer playlist={PLAYLIST[0]} width="100%" height={320}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 16px', background: 'linear-gradient(transparent, rgba(0,0,0,.8)' }}>
            <VideoProgressBar />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <VideoTime className="" />
              <VideoSpeed speeds={[0.5, 1, 1.5, 2]} />
            </div>
          </div>
        </VideoPlayer>

        {/* ── VOLUME ──────────────────────────────────────── */}
        <SectionTitle file="VideoVolume.tsx">Volume slider</SectionTitle>
        <Sub>VideoVolume — width personnalisable, accentColor suit le thème</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {([60, 100, 160, 240] as const).map(w => (
            <VideoPlayer key={w} playlist={PLAYLIST[0]}>
              <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
                <p style={{ fontSize: 11, color: '#fff', margin: '0 0 6px', fontFamily: 'ui-monospace, monospace' }}>width={w}</p>
                <VideoVolume width={w} />
              </div>
            </VideoPlayer>
          ))}
        </div>

        {/* ── SPEED ───────────────────────────────────────── */}
        <SectionTitle file="VideoSpeed.tsx">Sélecteur de vitesse</SectionTitle>
        <Sub>VideoSpeed — liste de vitesses personnalisable, menu déroulant</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              speeds défaut [0.5, 0.75, 1, 1.25, 1.5, 2]
            </p>
            <VideoPlayer playlist={PLAYLIST[0]}>
              <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                <VideoPlayPause size="sm" />
                <VideoSpeed />
              </div>
            </VideoPlayer>
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              speeds=[0.25, 0.5, 1, 2, 4]
            </p>
            <VideoPlayer playlist={PLAYLIST[0]}>
              <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                <VideoPlayPause size="sm" />
                <VideoSpeed speeds={[0.25, 0.5, 1, 2, 4]} />
              </div>
            </VideoPlayer>
          </div>

        </div>

        {/* ── FULLSCREEN ──────────────────────────────────── */}
        <SectionTitle file="VideoFullScreen.tsx">Bouton plein écran</SectionTitle>
        <Sub>VideoFullscreen — bascule requestFullscreen / exitFullscreen, icône Maximize / Minimize</Sub>

        <VideoPlayer playlist={PLAYLIST[0]} width="100%" height={280}>
          <div style={controlsBar}>
            <VideoPlayPause size="sm" />
            <div style={{ flex: 1 }}><VideoProgressBar /></div>
            <VideoFullscreen size="sm" variant="ghost" />
            <VideoFullscreen size="sm" variant="outline" />
            <VideoFullscreen size="sm" variant="primary" />
          </div>
        </VideoPlayer>

        {/* ── QUALITY ─────────────────────────────────────── */}
        <SectionTitle file="VideoQuality.tsx">Sélecteur de qualité</SectionTitle>
        <Sub>VideoQuality — s&apos;affiche uniquement quand src est un VideoSource[], retourne null pour une source unique</Sub>

        <VideoPlayer playlist={MULTI_QUALITY_PLAYLIST} width="100%" height={400}>
          <div style={controlsBar}>
            <VideoPrev size="sm" />
            <VideoPlayPause size="sm" />
            <VideoNext size="sm" />
            <VideoMute size="sm" />
            <div style={{ flex: 1 }}><VideoProgressBar /></div>
            <VideoTime className="" />
            <VideoQuality />
            <VideoSpeed />
            <VideoFullscreen size="sm" variant="ghost" />
          </div>
        </VideoPlayer>

        <Sub>Même player — vidéo 2 (single source) : VideoQuality disparaît automatiquement</Sub>
        <p style={{ fontSize: 12, color: C.txm, marginTop: -8 }}>
          Navigue vers la vidéo 2 avec le bouton suivant pour voir VideoQuality se masquer.
        </p>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Videos · VideoPlayer · VideoPlayPause · VideoMute · VideoVolume · VideoProgressBar · VideoTime · VideoSpeed · VideoNext · VideoPrev · VideoFullscreen · VideoQuality
          </p>
        </div>

      </div>
    </div>
  )
}
