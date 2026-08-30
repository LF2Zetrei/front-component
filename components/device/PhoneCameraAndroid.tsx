// components/device/chrome/PhoneCameraAndroid.tsx
"use client"

// Caméra perforée (punch-hole) centrée en haut, façon Android moderne.
export const PhoneCameraAndroid = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 12,
        height: 12,
        background: '#000',
        borderRadius: '50%',
        border: '1.5px solid #1a1a1a',
        zIndex: 10,
      }}
    />
  )
}