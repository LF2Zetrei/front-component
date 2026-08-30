// components/linktree/ClanBadge.tsx
"use client"
import { CSSProperties } from "react"
import { Tilt } from "@/components/animations/Tilt"
import { Avatar } from "@/components/Images/Avatar"

export type ClanBadgeProps = {
  // Logo du clan — passe le chemin une fois l'asset disponible.
  // fallback affiché tant que src n'est pas fourni.
  src?: string
  fallback?: string
  className?: string
  style?: CSSProperties
}

// Badge décoratif "appartenance à un clan", pensé pour être positionné
// à cheval sur le bord de la carte (voir .clanBadgeWrap dans
// duchesscats.module.css) — ce composant ne gère que le contenu
// visuel (Tilt + Avatar), pas son positionnement, qui dépend de
// l'endroit où il est utilisé.
export const ClanBadge = ({ src, fallback = '?', className, style }: ClanBadgeProps) => {
  return (
    <Tilt
      mode="pendulum"
      angleFrom={-10}
      angleTo={10}
      speed={14}
      className={className}
      style={style}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          padding: 3,
          background: 'linear-gradient(135deg, #FFD6F0, #C9A2FF)',
          boxShadow: '0 4px 16px rgba(0,0,0,.35), 0 0 18px rgba(216,150,255,.45)',
          boxSizing: 'border-box',
        }}
      >
        <Avatar
          size="lg"
          src={src}
          fallback={fallback}
          style={{ width: '100%', height: '100%', background: '#3A2356', border: '2px solid #1A1130' }}
        />
      </div>
    </Tilt>
  )
}