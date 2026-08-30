// components/device/DeviceFrame.tsx
"use client"

import { CSSProperties, ReactNode } from "react"
import { PhoneNotchIOS } from "./PhoneNotchIOS"
import { PhoneCameraAndroid } from "./PhoneCameraAndroid"
import { PhoneGenericTop } from "./PhoneGenericTop"
import { PhoneHomeIndicatorIOS } from "./PhoneHomeIndicatorIOS"
import { DesktopBarMacOS } from "./DesktopBarMacOS"
import { DesktopBarWindows } from "./DesktopBarWindows"
import { DesktopBarGeneric } from "./DesktopBarGeneric"

export type DeviceFrameType = 'phone' | 'desktop' | 'free'
export type PhoneStyle = 'generic' | 'ios' | 'android'
export type DesktopStyle = 'macos' | 'windows' | 'generic'

export type DeviceFrameProps = {
  type: DeviceFrameType

  phoneStyle?: PhoneStyle
  desktopStyle?: DesktopStyle

  // Affiche/masque le chrome décoratif par défaut (notch, barre OS...).
  // N'a d'effet que si `header`/`footer` ne sont pas fournis.
  showHeader?: boolean
  showFooter?: boolean

  // Si fournis, REMPLACENT le chrome décoratif par défaut.
  // Pour combiner chrome OS + contenu, composez vous-même :
  // header={<><DesktopBarMacOS /><TabBar .../></>}
  header?: ReactNode
  footer?: ReactNode

  children: ReactNode
  width?: number | string
  height?: number | string
  className?: string
  style?: CSSProperties
}

// Dimensions par défaut selon le type de chassis.
const DEFAULT_SIZE: Record<Exclude<DeviceFrameType, 'free'>, { width: number; height: number }> = {
  phone: { width: 280, height: 580 },
  desktop: { width: 720, height: 460 },
}

// Le chrome décoratif par défaut pour un téléphone, selon le style.
function renderPhoneChrome(phoneStyle: PhoneStyle, showHeader: boolean, showFooter: boolean) {
  const top = showHeader && (
    phoneStyle === 'ios' ? <PhoneNotchIOS /> :
    phoneStyle === 'android' ? <PhoneCameraAndroid /> :
    <PhoneGenericTop />
  )

  // Android et generic n'ont pas de footer décoratif standard.
  const bottom = showFooter && phoneStyle === 'ios' && <PhoneHomeIndicatorIOS />

  return { top, bottom }
}

// La barre de titre desktop par défaut, selon le style.
function renderDesktopBar(desktopStyle: DesktopStyle) {
  switch (desktopStyle) {
    case 'macos': return <DesktopBarMacOS />
    case 'windows': return <DesktopBarWindows />
    case 'generic': return <DesktopBarGeneric/>
  }
}

export const DeviceFrame = ({
  type,
  phoneStyle = 'ios',
  desktopStyle = 'macos',
  showHeader = true,
  showFooter = true,
  header,
  footer,
  children,
  width,
  height,
  className,
  style,
}: DeviceFrameProps) => {
  if (type === 'free') {
    return (
      <div
        className={className}
        style={{
          position: 'relative',
          width: width ?? '100%',
          height: height ?? '100%',
          overflow: 'hidden',
          ...style,
        }}
      >
        {header}
        {children}
        {footer}
      </div>
    )
  }

  const defaults = DEFAULT_SIZE[type]
  const finalWidth = width ?? defaults.width
  const finalHeight = height ?? defaults.height

  if (type === 'phone') {
    const { top, bottom } = renderPhoneChrome(phoneStyle, showHeader, showFooter)

    return (
      <div
        className={className}
        style={{
          position: 'relative',
          width: finalWidth,
          height: finalHeight,
          background: '#0a0a0a',
          borderRadius: 44,
          padding: 12,
          boxSizing: 'border-box',
          boxShadow: '0 12px 40px rgba(0,0,0,.35)',
          ...style,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 32,
            overflow: 'hidden',
            background: '#000',
          }}
        >
          {header ?? top}
          {children}
          {footer ?? bottom}
        </div>
      </div>
    )
  }

  // type === 'desktop'
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: finalWidth,
        height: finalHeight,
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 16px 48px rgba(0,0,0,.3)',
        display: 'flex',
        flexDirection: 'column',
        background: '#000',
        ...style,
      }}
    >
      {showHeader && (header ?? renderDesktopBar(desktopStyle))}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        {children}
      </div>
      {showFooter && footer}
    </div>
  )
}