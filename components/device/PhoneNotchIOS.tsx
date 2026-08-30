// components/device/chrome/PhoneNotchIOS.tsx
"use client"

// Notch noir centré en haut, façon iPhone classique.
export const PhoneNotchIOS = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 8,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 90,
        height: 22,
        background: '#000',
        borderRadius: 99,
        zIndex: 10,
      }}
    />
  )
}