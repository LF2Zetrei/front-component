"use client";

import { useEffect, useMemo, useRef } from "react";
import { Bracket, Cable, Face, mulberry32, NeonSignsProps, ResolvedSign } from "./NeonPrimitives";

/**
 * NeonSigns — enseignes néon suspendues à des câbles qui se balancent.
 * Deux types d'enseignes : panneaux texte rectangulaires, et flèches
 * dont le contour lui-même est découpé en forme de flèche.
 *
 * Usage :
 *   <div style={{ position: "relative", height: 340 }}>
 *     <NeonSigns
 *       signs={[
 *         { type: "panel", text: "!lurk", color: "#9B6DFF" },
 *         { type: "arrow", shape: "cat", dir: "right", color: "#4DD9AC" },
 *         { type: "arrow", shape: "rounded", dir: "down", color: "#FF6EC7", text: "SUB" },
 *         {
 *           type: "panel", text: "RAID", color: "#FFB347", cable: 50,
 *           child: { type: "arrow", shape: "straight", dir: "down", color: "#FF4D5A", size: 0.6 },
 *         },
 *       ]}
 *     />
 *   </div>
 *
 * Le conteneur parent doit être `position: relative` avec une hauteur
 * définie : les enseignes pendent depuis son bord haut.
 *
 * Props globales :
 *   signs      Array d'enseignes (voir shapes ci-dessous)
 *   amplitude  Amplitude max du balancement en degrés (défaut 3)
 *   speed      Multiplicateur de vitesse global (défaut 1)
 *   seed       Fige le placement aléatoire (défaut 42)
 *   surface    Couleur de fond des panneaux/flèches (défaut rgba(13,10,26,.82))
 *              Priorité : sign.surface > surface > fallback
 *              Pour un enfant : child.surface > sign.surface > surface > fallback
 *
 * Champs communs à toutes les enseignes :
 *   type    "panel" | "arrow"           (défaut "panel")
 *   color   string — couleur du néon    (requis)
 *   x       number — position en %      (sinon répartition auto)
 *   cable   number — longueur câble px  (défaut aléatoire 40–110)
 *   size    number — échelle, 1 = base  (défaut 1)
 *   depth   number — 0.7–1.1, <1 = plus loin (réduit, flouté, derrière)
 *   child   object — enseigne enchaînée suspendue sous celle-ci
 *
 * Champs spécifiques "panel" :
 *   text    string — texte affiché      (requis)
 *   border  number — épaisseur tube px  (défaut 3)
 *
 * Champs spécifiques "arrow" :
 *   shape   "straight" | "rounded" | "cat"  (défaut "straight")
 *   dir     "right" | "left" | "up" | "down" (défaut "right")
 *   weight  number — épaisseur tube px      (défaut 3)
 *   text    string — texte optionnel dans le corps de la flèche
 *           (sur la forme "cat", le texte remplace le visage)
 */

export default function NeonSigns({
  signs = [],
  amplitude = 3,
  speed = 1,
  seed = 42,
  surface,
}: NeonSignsProps) {
  const rootRefs = useRef<(HTMLDivElement | null)[]>([]);
  const childRefs = useRef<(HTMLDivElement | null)[]>([]);

  const resolved = useMemo<ResolvedSign[]>(() => {
    const rnd = mulberry32(seed);
    const rand = (a: number, b: number) => a + rnd() * (b - a);
    const slotW = 88 / Math.max(signs.length, 1);
    return signs.map((s, i) => ({
      type: "panel" as const,
      ...s,
      x: s.x ?? +(3 + i * slotW + rand(0.05, 0.55) * slotW).toFixed(1),
      cable: s.cable ?? Math.round(rand(40, 110)),
      size: s.size ?? 1,
      depth: s.depth ?? +rand(0.75, 1.05).toFixed(2),
      swing: { k: rand(0.7, 1.3), f: rand(0.45, 1), p: rand(0, Math.PI * 2) },
      childSwing: s.child
        ? { k: rand(0.5, 0.8), f: rand(0.9, 1.5), p: rand(0, Math.PI * 2) }
        : null,
    }));
  }, [signs, seed]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf: number;
    const loop = (ts: number) => {
      const t = (ts / 1000) * speed * 2;
      resolved.forEach((s, i) => {
        const el = rootRefs.current[i];
        if (el) {
          const a = (amplitude * s.swing.k) / Math.max(s.depth, 0.5);
          el.style.transform = `rotate(${(a * 0.9 * Math.sin(t * s.swing.f + s.swing.p)).toFixed(2)}deg)`;
        }
        const ch = childRefs.current[i];
        if (ch && s.childSwing) {
          ch.style.transform = `rotate(${(amplitude * s.childSwing.k * Math.sin(t * s.childSwing.f + s.childSwing.p)).toFixed(2)}deg)`;
        }
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [resolved, amplitude, speed]);

  return (
    <>
      {resolved.map((s, i) => {
        const far = s.depth < 0.9;
        return (
          <div
            key={i}
            ref={(el) => { rootRefs.current[i] = el; }}
            style={{
              position: "absolute",
              top: -4,
              left: `${s.x}%`,
              transformOrigin: "50% 0",
              zIndex: Math.round(s.depth * 20),
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transform: `scale(${s.depth})`,
                transformOrigin: "50% 0",
                opacity: far ? 0.82 : 1,
                filter: far
                  ? `blur(${((0.95 - s.depth) * 2).toFixed(1)}px) saturate(.85)`
                  : "none",
              }}
            >
              <Cable length={s.cable} />
              <Bracket />
              <Face {...s} surface={s.surface ?? surface} />
              {s.child && (
                <div
                  ref={(el) => { childRefs.current[i] = el; }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    transformOrigin: "50% 0",
                  }}
                >
                  <Cable length={s.child.cable ?? 28} />
                  <Bracket />
                  <Face size={s.size * 0.72} {...s.child} surface={s.child.surface ?? s.surface ?? surface} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
