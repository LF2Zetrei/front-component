// components/ui/Tilt.tsx
"use client"
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react"

export type TiltMode = 'static' | 'pendulum' | 'sweep' | 'spin'
export type SpinDirection = 'cw' | 'ccw'

export type TiltProps = {
  children: ReactNode
  mode?: TiltMode

  // static  → angle utilisé seul, fixe.
  // pendulum/sweep → bornes du trajet.
  angle?: number
  angleFrom?: number
  angleTo?: number

  // spin → nombre de tours par boucle (1 = 360°). cw = sens horaire.
  turns?: number
  direction?: SpinDirection

  // Vitesse en degrés par seconde — un seul paramètre pour les trois
  // modes animés, plutôt qu'une "duration" qu'il faudrait recalculer
  // à la main à chaque changement de plage d'angle. Avec speed, changer
  // angleFrom/angleTo ne désynchronise jamais le rythme perçu.
  speed?: number

  className?: string
  style?: CSSProperties
}

// Tilt penche son contenu — statiquement ou animé. Le calcul tourne sur
// requestAnimationFrame et écrit directement style.transform via une
// ref, sans passer par un state React à chaque frame : c'est le même
// principe déjà utilisé dans NeonSigns pour le balancement des câbles,
// repris ici pour rester cohérent et éviter un re-render à 60fps.
export const Tilt = ({
  children,
  mode = 'static',
  angle = 0,
  angleFrom = -5,
  angleTo = 5,
  turns = 1,
  direction = 'cw',
  speed = 30,
  className,
  style,
}: TiltProps) => {
  const ref = useRef<HTMLDivElement>(null)
  // sweep se fige après un seul trajet — ce flag empêche de relancer
  // la boucle raf une fois la cible atteinte. C'est une ref et non un
  // state : il ne pilote aucun rendu, juste la logique interne de
  // l'effet, donc pas besoin de re-render quand il change.
  const sweepDoneRef = useRef(false)

  useEffect(() => {
    if (!ref.current) return

    if (mode === 'static') {
      ref.current.style.transform = `rotate(${angle}deg)`
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Respecte la préférence d'accessibilité : pose l'angle final
      // sans jouer l'animation, plutôt que de l'ignorer totalement.
      const finalAngle = mode === 'spin' ? angle : angleTo
      ref.current.style.transform = `rotate(${finalAngle}deg)`
      return
    }

    let raf: number
    const start = performance.now()

    if (mode === 'pendulum') {
      const range = angleTo - angleFrom
      const mid = (angleFrom + angleTo) / 2
      // Période d'un aller-retour complet, dérivée de speed (°/s) et
      // de l'amplitude du trajet — plus l'amplitude est grande, plus
      // un cycle prend de temps, à vitesse angulaire perçue constante.
      const periodMs = (Math.abs(range) * 2 / speed) * 1000

      const loop = (t: number) => {
        const elapsed = t - start
        const phase = (elapsed % periodMs) / periodMs
        const wave = Math.sin(phase * Math.PI * 2)
        if (ref.current) ref.current.style.transform = `rotate(${mid + wave * (range / 2)}deg)`
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    if (mode === 'sweep' && !sweepDoneRef.current) {
      const range = angleTo - angleFrom
      const durationMs = (Math.abs(range) / speed) * 1000

      const loop = (t: number) => {
        const elapsed = t - start
        const progress = Math.min(elapsed / durationMs, 1)
        const current = angleFrom + range * progress
        if (ref.current) ref.current.style.transform = `rotate(${current}deg)`
        if (progress < 1) {
          raf = requestAnimationFrame(loop)
        } else {
          sweepDoneRef.current = true
        }
      }
      raf = requestAnimationFrame(loop)
    }

    if (mode === 'spin') {
      const totalDegrees = 360 * turns
      const sign = direction === 'cw' ? 1 : -1
      const durationMs = (totalDegrees / speed) * 1000

      const loop = (t: number) => {
        const elapsed = (t - start) % durationMs
        const progress = elapsed / durationMs
        const current = angle + sign * totalDegrees * progress
        if (ref.current) ref.current.style.transform = `rotate(${current}deg)`
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    return () => cancelAnimationFrame(raf)
  }, [mode, angle, angleFrom, angleTo, turns, direction, speed])

  // sweep doit rejouer si angleFrom/angleTo changent après coup (ex:
  // re-déclenché par une prop externe) — on réarme le flag quand les
  // bornes changent plutôt que de figer définitivement après le tout
  // premier trajet. Écrire une ref dans un effet ne déclenche aucun
  // re-render, donc aucun warning de cascade ici.
  useEffect(() => {
    sweepDoneRef.current = false
  }, [angleFrom, angleTo])

  return (
    <div
      ref={ref}
      className={className}
      style={{ display: 'inline-block', willChange: 'transform', ...style }}
    >
      {children}
    </div>
  )
}