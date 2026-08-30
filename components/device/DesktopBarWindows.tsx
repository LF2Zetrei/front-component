// components/device/chrome/DesktopBarWindows.tsx
"use client"
import { ReactNode } from "react"

export type DesktopBarWindowsProps = {
  title?: string
  children?: ReactNode // contenu custom à gauche, à la place du titre
}

// Barre de titre Windows : titre à gauche, boutons − □ × à droite.
export const DesktopBarWindows = ({ title, children }: DesktopBarWindowsProps) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '0 0 0 14px',
        background: '#1F1B2E',
        borderBottom: '1px solid #2A2440',
        height: 36,
      }}
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', minWidth: 0 }}>
        {children ?? (
          <span
            style={{
              fontSize: 12,
              color: '#C9C2DE',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {title ?? 'CatBut'}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', height: '100%', flexShrink: 0 }}>
        {['−', '□', '×'].map((sym, i) => (
          <div
            key={sym}
            style={{
              width: 44,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              color: '#C9C2DE',
              background: i === 2 ? undefined : undefined,
            }}
          >
            {sym}
          </div>
        ))}
      </div>
    </div>
  )
}