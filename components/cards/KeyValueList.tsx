// components/ui/KeyValueList.tsx
"use client"
import { CSSProperties, ReactNode } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toTextCSS } from "@/lib/colors"

export type KeyValueItem = {
  key: ReactNode
  value: ReactNode
}

export type KeyValueListProps = {
  items: KeyValueItem[]
  className?: string
  style?: CSSProperties
}

// Pour afficher les paramètres d'un handler CatBut (duration,
// requiredPrivilege, precheckHandler...) de façon structurée — le
// besoin identifié dès la conception de l'éditeur de commande, avant
// même que l'éditeur lui-même n'existe encore.
export const KeyValueList = ({ items, className, style }: KeyValueListProps) => {
  const { theme } = useTheme()

  return (
    <dl className={className} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 8, ...style }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 13 }}>
          <dt style={{ ...toTextCSS(theme.components.keyValueList.textMuted) }}>{item.key}</dt>
          <dd style={{ margin: 0, fontFamily: 'ui-monospace, monospace', textAlign: 'right', ...toTextCSS(theme.components.keyValueList.text) }}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}