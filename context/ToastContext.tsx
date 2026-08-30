// context/ToastContext.tsx
"use client"
import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, ReactNode } from "react"
import { createPortal } from "react-dom"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toBorderCSS, toTextCSS, SolidColor } from "@/lib/colors"

export type ToastVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

type ToastItem = {
  id: number
  message: ReactNode
  variant: ToastVariant
  duration: number
}

type ToastContextValue = {
  // toast.success("Commande créée") plutôt que toast({ message, variant }) —
  // l'API la plus utilisée doit être la plus courte à écrire.
  toast: {
    (message: ReactNode, opts?: { variant?: ToastVariant; duration?: number }): void
    success: (message: ReactNode, duration?: number) => void
    warning: (message: ReactNode, duration?: number) => void
    danger: (message: ReactNode, duration?: number) => void
    info: (message: ReactNode, duration?: number) => void
  }
  dismiss: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}

const DEFAULT_DURATION = 4000
let _nextToastId = 0

// useSyncExternalStore : SSR retourne false (pas de portal), client retourne true.
// Evite le mismatch d'hydratation sans useState + useEffect.
const _subscribe = () => () => {}
const _clientSnapshot = () => true
const _serverSnapshot = () => false

function getVariantColor(variant: ToastVariant, theme: ReturnType<typeof useTheme>['theme']): SolidColor {
  switch (variant) {
    case 'success': return theme.components.toast.success as SolidColor
    case 'warning': return theme.components.toast.warning as SolidColor
    case 'danger':  return theme.components.toast.danger as SolidColor
    case 'info':    return theme.components.toast.info as SolidColor
    case 'default': return theme.components.toast.primary as SolidColor
  }
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme()
  const [items, setItems] = useState<ToastItem[]>([])
  const mounted = useSyncExternalStore(_subscribe, _clientSnapshot, _serverSnapshot)

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const push = useCallback(
    (message: ReactNode, opts?: { variant?: ToastVariant; duration?: number }) => {
      const id = _nextToastId++
      const duration = opts?.duration ?? DEFAULT_DURATION
      setItems((prev) => [...prev, { id, message, variant: opts?.variant ?? 'default', duration }])
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration)
      }
    },
    [dismiss]
  )

  const toast = useMemo((): ToastContextValue['toast'] => Object.assign(
    (message: ReactNode, opts?: { variant?: ToastVariant; duration?: number }) => push(message, opts),
    {
      success: (message: ReactNode, duration?: number) => push(message, { variant: 'success', duration }),
      warning: (message: ReactNode, duration?: number) => push(message, { variant: 'warning', duration }),
      danger:  (message: ReactNode, duration?: number) => push(message, { variant: 'danger', duration }),
      info:    (message: ReactNode, duration?: number) => push(message, { variant: 'info', duration }),
    }
  ), [push])

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      {mounted &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              zIndex: 2000,
              pointerEvents: 'none',
            }}
          >
            {items.map((item) => {
              const color = getVariantColor(item.variant, theme)
              return (
                <div
                  key={item.id}
                  role="status"
                  onClick={() => dismiss(item.id)}
                  style={{
                    pointerEvents: 'auto',
                    cursor: 'pointer',
                    minWidth: 240,
                    maxWidth: 360,
                    padding: '12px 16px',
                    borderRadius: 10,
                    background: toCSS(theme.components.toast.surface),
                    ...toBorderCSS(color),
                    borderWidth: 1.5,
                    borderStyle: 'solid',
                    borderLeftWidth: 3,
                    ...toTextCSS(theme.components.toast.text),
                    fontSize: 13,
                    boxShadow: '0 8px 24px rgba(0,0,0,.3)',
                    animation: 'catbut-toast-in 0.2s ease',
                  }}
                >
                  {item.message}
                </div>
              )
            })}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  )
}