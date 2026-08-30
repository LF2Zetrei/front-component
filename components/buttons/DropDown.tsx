// components/ui/Dropdown.tsx
"use client"
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react"
import { Color, toCSS } from "@/lib/colors"

export type DropdownDirection = 'down' | 'up' | 'left' | 'right'

export type DropdownProps = {
  // Ce qui déclenche l'ouverture/fermeture au clic. Le composant
  // n'impose aucune forme — passe un bouton, un avatar, un texte...
  // Accepte aussi une render-prop quand le trigger a besoin de
  // connaître l'état d'ouverture (ex: une flèche qui pivote).
  trigger: ReactNode | ((state: { isOpen: boolean }) => ReactNode)

  // Le contenu révélé à l'ouverture.
  children: ReactNode

  direction?: DropdownDirection
  background?: Color
  duration?: number // ms

  // Ferme le dropdown au clic en dehors. true par défaut — la plupart
  // des menus/dropdowns doivent se fermer ainsi ; passe false pour les
  // cas où tu gères la fermeture toi-même (ex: contenu avec son propre
  // bouton de fermeture).
  closeOnOutsideClick?: boolean

  // Contrôle externe optionnel. Si fourni, le composant devient
  // contrôlé : open/onOpenChange pilotent l'état depuis le parent.
  open?: boolean
  onOpenChange?: (open: boolean) => void

  // Quand true, le panel est dans le flux du document (pousse le contenu
  // en dessous/au-dessus). À utiliser pour Disclosure/accordéon.
  // Quand false (défaut), le panel est en position absolute et survole
  // le contenu — comportement classique d'un menu déroulant.
  flow?: boolean

  className?: string
  triggerClassName?: string
  panelClassName?: string
  style?: CSSProperties
}

const AXIS: Record<DropdownDirection, 'height' | 'width'> = {
  down: 'height',
  up: 'height',
  left: 'width',
  right: 'width',
}

const ORIGIN: Record<DropdownDirection, string> = {
  down: 'top',
  up: 'bottom',
  left: 'right',
  right: 'left',
}

export const Dropdown = ({
  trigger,
  children,
  direction = 'down',
  background,
  duration = 200,
  closeOnOutsideClick = true,
  open: controlledOpen,
  onOpenChange,
  flow = false,
  className,
  triggerClassName,
  panelClassName,
  style,
}: DropdownProps) => {
  const [internalOpen, setInternalOpen] = useState(false)
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen

  const wrapperRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // Ref sur la div contenu (enfant direct du panel).
  // Nécessaire pour 'up' et 'left' : le contenu y est position:absolute,
  // donc il ne contribue PAS au scrollHeight/scrollWidth du panel parent.
  // offsetHeight/offsetWidth sur la div contenu fonctionne dans tous les cas.
  const contentRef = useRef<HTMLDivElement>(null)

  const [measured, setMeasured] = useState(0)

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  useEffect(() => {
    const axis = AXIS[direction]
    const isRev = direction === 'up' || direction === 'left'
    if (isRev) {
      // Contenu absolument positionné → mesurer depuis la div contenu directement.
      if (!contentRef.current) return
      setMeasured(axis === 'height' ? contentRef.current.offsetHeight : contentRef.current.offsetWidth)
    } else {
      // Contenu dans le flux → scrollHeight/scrollWidth du panel incluent l'overflow.
      if (!panelRef.current) return
      setMeasured(axis === 'height' ? panelRef.current.scrollHeight : panelRef.current.scrollWidth)
    }
  }, [isOpen, direction, children])

  useEffect(() => {
    if (!closeOnOutsideClick) return
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closeOnOutsideClick])

  const axis = AXIS[direction]
  const isReverse = direction === 'up' || direction === 'left'

  const resolvedTrigger = typeof trigger === 'function' ? trigger({ isOpen }) : trigger

  // ── Mode flow : panel dans le flux du document ──────────────────────
  // Utilisé par Disclosure/accordéon. flex column-reverse gère direction="up"
  // sans changer l'ordre du DOM.
  if (flow) {
    return (
      <div
        ref={wrapperRef}
        className={className}
        style={{
          display: 'flex',
          flexDirection: direction === 'up' ? 'column-reverse' : 'column',
          ...style,
        }}
      >
        <div
          className={triggerClassName}
          onClick={() => setOpen(!isOpen)}
          style={{ cursor: 'pointer' }}
        >
          {resolvedTrigger}
        </div>
        <div
          ref={panelRef}
          className={panelClassName}
          style={{
            overflow: 'hidden',
            height: isOpen ? measured : 0,
            opacity: isOpen ? 1 : 0,
            transition: `height ${duration}ms ease, opacity ${duration}ms ease`,
            background: background ? toCSS(background) : undefined,
          }}
          aria-hidden={!isOpen}
          inert={!isOpen ? true : undefined}
        >
          {children}
        </div>
      </div>
    )
  }

  // ── Mode overlay : panel en position absolute ───────────────────────
  const panelStyle: CSSProperties = {
    position: 'absolute',
    overflow: 'hidden',
    transition: `${axis} ${duration}ms ease, opacity ${duration}ms ease`,
    [axis]: isOpen ? measured : 0,
    opacity: isOpen ? 1 : 0,
    background: background ? toCSS(background) : undefined,
    zIndex: 30,
    ...(direction === 'down' && { top: '100%', left: 0 }),
    ...(direction === 'up' && { bottom: '100%', left: 0 }),
    ...(direction === 'right' && { left: '100%', top: 0 }),
    ...(direction === 'left' && { right: '100%', top: 0 }),
  }

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{ position: 'relative', display: 'inline-block', ...style }}
    >
      <div
        className={triggerClassName}
        onClick={() => setOpen(!isOpen)}
        style={{ cursor: 'pointer' }}
      >
        {resolvedTrigger}
      </div>

      <div
        ref={panelRef}
        className={panelClassName}
        style={panelStyle}
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
      >
        {/* isReverse (up/left) : le contenu doit rester collé au bord
            opposé à l'origine pendant que le panneau grandit, sinon il
            "glisse" visuellement plutôt que de sembler sortir du trigger. */}
        <div ref={contentRef} style={isReverse ? { position: 'absolute', [ORIGIN[direction]]: 0 } : undefined}>
          {children}
        </div>
      </div>
    </div>
  )
}