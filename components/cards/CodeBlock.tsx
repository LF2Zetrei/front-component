// components/ui/CodeBlock.tsx
"use client"
import { CSSProperties, useState } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, withAlpha, SolidColor } from "@/lib/colors"
import { Button } from "@/components/buttons/Button"

export type CodeBlockProps = {
  code: string
  language?: string
  // Affiche un bouton copier — désactivable pour des extraits trop
  // courts où le bouton serait plus encombrant qu'utile.
  copyable?: boolean
  className?: string
  style?: CSSProperties
}

// Pas de coloration syntaxique tokenisée ici (ça demanderait une
// dépendance comme Shiki/Prism) — pour la doc CatBut, qui montre
// surtout du JSON de config, un bloc monospace propre avec un bouton
// copier couvre déjà l'usage réel. À étendre avec un vrai tokenizer
// le jour où le besoin de coloration par langage devient concret.
export const CodeBlock = ({ code, language, copyable = true, className, style }: CodeBlockProps) => {
  const { theme } = useTheme()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        background: toCSS(theme.components.codeBlock.background),
        borderRadius: 12,
        overflow: 'hidden',
        ...style,
      }}
    >
      {(language || copyable) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 14px',
            borderBottom: `1px solid ${withAlpha(theme.components.codeBlock.border as SolidColor, 0.5)}`,
          }}
        >
          <span style={{ fontSize: 11, color: toCSS(theme.components.codeBlock.mutedText), fontFamily: 'ui-monospace, monospace' }}>
            {language ?? ''}
          </span>
          {copyable && (
            <Button variant="ghost" size="sm" icon={copied ? 'Check' : 'Copy'} onClick={handleCopy}>
              {copied ? 'Copié' : 'Copier'}
            </Button>
          )}
        </div>
      )}
      <pre
        style={{
          margin: 0,
          padding: 16,
          overflowX: 'auto',
          fontSize: 12.5,
          lineHeight: 1.6,
          fontFamily: 'ui-monospace, "JetBrains Mono", monospace',
          color: toCSS(theme.components.codeBlock.text),
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}