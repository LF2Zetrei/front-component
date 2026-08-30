// components/device/chrome/PhoneHomeIndicatorIOS.tsx
"use client"

// Petite barre home indicator en bas, façon iPhone sans bouton home.
export const PhoneHomeIndicatorIOS = () => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 6,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 110,
        height: 4,
        background: '#fff',
        borderRadius: 99,
        zIndex: 10,
        opacity: 0.9,
      }}
    />
  )
}