// components/device/chrome/DesktopBarGeneric.tsx
"use client"
import { ReactNode } from "react"

export type DesktopBarGenericProps = {
  title?: string
  children?: ReactNode
}

// Barre de titre neutre — un simple bandeau avec 3 points décoratifs
// gris, sans référence à un OS précis.
export const DesktopBarGeneric = ({ title, children }: DesktopBarGenericProps) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 14px',
        background: 'rgba(155,109,255,.08)',
        borderBottom: '1px solid rgba(155,109,255,.18)',
      }}
    >
      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(155,109,255,.4)' }} />
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(155,109,255,.4)' }} />
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(155,109,255,.4)' }} />
      </div>

      <div style={{ flex: 1, textAlign: 'center', minWidth: 0 }}>
        {children ?? (
          <span
            style={{
              fontSize: 12,
              color: '#8A7FA8',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {title ?? 'CatBut'}
          </span>
        )}
      </div>

      <div style={{ width: 8 * 3 + 6 * 2, flexShrink: 0 }} />
    </div>
  )
}