// components/ui/Stat.tsx
"use client"
import { CSSProperties, ReactNode } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toTextCSS } from "@/lib/colors"
import { CountUp } from "@/components/animations/CountUp"

export type StatProps = {
  label: ReactNode
  // value: number → anime via CountUp (déjà construit). value: string
  // → affiché tel quel (ex: "12.4k" déjà formaté côté serveur, où
  // l'animation de comptage n'aurait pas de sens).
  value: number | string
  icon?: ReactNode
  duration?: number
  className?: string
  style?: CSSProperties
}

// Stat réutilise CountUp plutôt que de réimplémenter une animation de
// chiffre — c'est exactement le genre de composant qu'on avait
// construit CountUp pour alimenter (vue d'ensemble du dashboard :
// "348 commandes aujourd'hui").
export const Stat = ({ label, value, icon, duration = 1000, className, style }: StatProps) => {
  const { theme } = useTheme()

  return (
    <div
      className={className}
      style={{ display: 'flex', flexDirection: 'column', gap: 4, ...style }}
    >
      {icon && <div style={{ ...toTextCSS(theme.components.stat.textMuted) }}>{icon}</div>}
      <div style={{ fontSize: 24, fontWeight: 500, fontFamily: 'ui-monospace, monospace', ...toTextCSS(theme.components.stat.text) }}>
        {typeof value === 'number' ? <CountUp target={value} duration={duration} direction="up" /> : value}
      </div>
      <div style={{ fontSize: 12, ...toTextCSS(theme.components.stat.textMuted) }}>{label}</div>
    </div>
  )
}