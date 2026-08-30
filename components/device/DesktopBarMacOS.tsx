// components/device/chrome/DesktopBarMacOS.tsx
"use client"
import { ReactNode } from "react"

export type DesktopBarMacOSProps = {
  url?: string
  children?: ReactNode // contenu custom à la place de l'URL (ex: titre, recherche)
}

// Barre de titre macOS : 3 points (rouge/jaune/vert) + barre d'adresse centrée.
export const DesktopBarMacOS = ({ url, children }: DesktopBarMacOSProps) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 14px',
        background: '#E8E6F0',
        borderBottom: '1px solid #D5D2E0',
      }}
    >
      <div style={{ display: 'flex', gap: 7, flexShrink: 0 }}>
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F57' }} />
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FEBC2E' }} />
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28C840' }} />
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3px 0',
        }}
      >
        {children ?? (
          <span
            style={{
              fontSize: 11,
              color: '#6B6280',
              background: '#fff',
              padding: '3px 16px',
              borderRadius: 99,
              maxWidth: '70%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {url ?? 'catbut.gg'}
          </span>
        )}
      </div>

      {/* espace symétrique pour garder l'url centrée */}
      <div style={{ width: 11 * 3 + 7 * 2, flexShrink: 0 }} />
    </div>
  )
}
