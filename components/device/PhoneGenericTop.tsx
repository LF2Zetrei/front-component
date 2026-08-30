// components/device/chrome/PhoneGenericTop.tsx
"use client"

// Encoche neutre simple en haut — speaker + caméra, sans
// référence à une marque précise.
export const PhoneGenericTop = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        zIndex: 10,
      }}
    >
      <div style={{ width: 36, height: 5, background: '#000', borderRadius: 99 }} />
      <div style={{ width: 7, height: 7, background: '#000', borderRadius: '50%' }} />
    </div>
  )
}