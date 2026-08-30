"use client";

import { useState } from "react";
import { ScrollReveal }    from "@/components/animations/ScrollReveal";
import { FadeIn }          from "@/components/animations/FadeIn";
import { FadeOut }         from "@/components/animations/FadeOut";
import { ScrollContainer } from "@/components/animations/ScrollContainer";
import { InfiniteScroll }  from "@/components/animations/InfiniteScroll";
import { Parallax }        from "@/components/animations/Parallax";
import { Carousel }        from "@/components/animations/Carousel";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { CountUp }         from "@/components/animations/CountUp";
import { TypeWriter }      from "@/components/animations/TypeWriter";
import { Pulse }           from "@/components/animations/Pulse";
import { FlipAny }         from "@/components/animations/FlipAny";
import NeonSigns           from "@/components/NeonSigns";

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bg:      "#0D0A1A",
  bg2:     "#130E28",
  bgc:     "#1A1232",
  tx:      "#F0EBFF",
  txm:     "#8A7FA8",
  purple:  "#9B6DFF",
  pink:    "#FF6EC7",
  teal:    "#4DD9AC",
  amber:   "#FFB347",
  red:     "#FF4D5A",
  blue:    "#5AC8FF",
  brd:     "rgba(155,109,255,.18)",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const grad = `linear-gradient(120deg, ${C.purple}, ${C.pink})`;

function SectionTitle({ children }: { children: string }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
        composant
      </p>
      <h2 style={{ fontSize: 26, fontWeight: 500, color: C.tx, margin: 0 }}>{children}</h2>
      <div style={{ height: 1, background: `linear-gradient(90deg, ${C.purple}55, transparent)`, marginTop: 12 }} />
    </div>
  );
}

function Demo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <p style={{ fontSize: 12, color: C.txm, marginBottom: 10, fontFamily: "ui-monospace, monospace" }}>{label}</p>
      <div style={{ background: C.bgc, border: `1px solid ${C.brd}`, borderRadius: 14, padding: 24 }}>
        {children}
      </div>
    </div>
  );
}

function FlipFace({ color, title, subtitle }: { color: string; title: string; subtitle?: string }) {
  return (
    <div style={{
      width: "100%", height: "100%",
      borderRadius: 14,
      border: `2px solid ${color}`,
      background: `${color}14`,
      boxShadow: `0 0 18px ${color}44, inset 0 0 12px ${color}22`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 6,
    }}>
      <span style={{ color, fontWeight: 600, fontSize: 16, fontFamily: "ui-monospace, monospace" }}>{title}</span>
      {subtitle && <span style={{ color: C.txm, fontSize: 12, textAlign: "center", padding: "0 12px" }}>{subtitle}</span>}
    </div>
  );
}

function Tag({ children, color = C.purple }: { children: string; color?: string }) {
  return (
    <div style={{
      display: "inline-block", padding: "6px 14px",
      border: `2px solid ${color}`, borderRadius: 8,
      color, fontFamily: "ui-monospace, monospace", fontWeight: 500, fontSize: 14,
      background: "rgba(13,10,26,.82)", whiteSpace: "nowrap",
      boxShadow: `0 0 12px ${color}55, inset 0 0 8px ${color}22`,
      textShadow: `0 0 8px ${color}`,
    }}>
      {children}
    </div>
  );
}

// ─── NeonSigns config ─────────────────────────────────────────────────────────
const SIGNS_DEMO = [
  { type: "panel" as const, text: "!lurk",    color: C.purple, cable: 55, border: 3, size: 0.95, depth: 1,    x: 4  },
  { type: "arrow" as const, shape: "cat" as const,      dir: "right" as const, color: C.pink,   cable: 44, weight: 3, size: 0.88, depth: 0.83, x: 16 },
  { type: "panel" as const, text: "!duel",    color: C.teal,   cable: 90, border: 3, size: 0.92, depth: 0.92, x: 28,
    child: { type: "panel" as const, text: "!accept", color: C.teal, cable: 28, border: 2, size: 0.65 } },
  { type: "arrow" as const, shape: "rounded" as const,  dir: "right" as const, color: C.amber,  cable: 52, weight: 3, size: 0.9,  depth: 1.02, x: 42 },
  { type: "panel" as const, text: "SUB",      color: C.pink,   cable: 70, border: 3, size: 1,    depth: 1,    x: 55,
    pulse: "sign" as const, pulseScale: 1.06, pulseDuration: 1800 },
  { type: "panel" as const, text: "RAID",     color: C.amber,  cable: 50, border: 3, size: 0.9,  depth: 0.88, x: 67,
    typewriter: true, typewriterSpeed: 120 },
  { type: "arrow" as const, shape: "straight" as const, dir: "down" as const,  color: C.purple, cable: 38, weight: 2.5, size: 0.8, depth: 0.79, x: 79 },
  { type: "panel" as const, text: "!clip",    color: C.blue,   cable: 80, border: 2.5, size: 0.8, depth: 0.78, x: 88 },
];

const SIGNS_EFFECTS = [
  { type: "panel" as const, text: "Pulse sign", color: C.pink,   cable: 60, border: 3, size: 1, x: 8,
    pulse: "sign" as const, pulseScale: 1.08, pulseDuration: 1600 },
  { type: "panel" as const, text: "Pulse text", color: C.purple, cable: 75, border: 3, size: 1, x: 35,
    pulse: "text" as const, pulseScale: 1.1, pulseDuration: 1200 },
  { type: "panel" as const, text: "TypeWriter", color: C.teal,   cable: 50, border: 3, size: 1, x: 62,
    typewriter: true, typewriterSpeed: 100 },
  { type: "arrow" as const, shape: "cat" as const, dir: "right" as const, color: C.amber, cable: 65, weight: 3, size: 0.95, x: 82,
    pulse: "sign" as const, pulseScale: 1.05, pulseDuration: 2200 },
];

// ─── Page principale ──────────────────────────────────────────────────────────
export default function AnimationsTestPage() {
  const [fadeOutVisible, setFadeOutVisible] = useState(true);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.tx, fontFamily: "system-ui, sans-serif" }}>

      {/* ── HEADER ── */}
      <div style={{ background: C.bg2, borderBottom: `1px solid ${C.brd}`, padding: "18px 48px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🐱</div>
            <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut</span>
          </a>
          <span style={{ color: C.txm, fontSize: 14 }}>/ Animations</span>
          <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>12 composants · NeonSigns</span>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "64px 32px" }}>

        <SectionTitle>NeonSigns</SectionTitle>

        <Demo label="Panneaux + flèches + enfants enchaînés — amplitude=3, speed=1">
          <div style={{ position: "relative", height: 280, overflow: "hidden" }}>
            <NeonSigns signs={SIGNS_DEMO} amplitude={3} speed={1} seed={42} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: `linear-gradient(transparent, ${C.bgc})` }} />
          </div>
        </Demo>

        <Demo label="Effets Pulse (sign / text) + TypeWriter + chat arrow">
          <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
            <NeonSigns signs={SIGNS_EFFECTS} amplitude={4} speed={0.7} seed={7} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: `linear-gradient(transparent, ${C.bgc})` }} />
          </div>
        </Demo>

        <Demo label="Amplitude forte (6°), vitesse lente (0.4)">
          <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
            <NeonSigns
              signs={[
                { type: "panel", text: "HYPE", color: C.red,    cable: 80, border: 3, size: 1.1, x: 10 },
                { type: "arrow", shape: "straight", dir: "right", color: C.purple, cable: 50, weight: 3, size: 1, x: 38 },
                { type: "panel", text: "!so",  color: C.teal,   cable: 60, border: 3, size: 0.9, x: 62 },
                { type: "arrow", shape: "rounded", dir: "left",  color: C.pink, cable: 45, weight: 3, size: 0.85, x: 82 },
              ]}
              amplitude={6} speed={0.4} seed={99}
            />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: `linear-gradient(transparent, ${C.bgc})` }} />
          </div>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>FadeIn</SectionTitle></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {(["up", "down", "left", "right", "none"] as const).map((dir) => (
            <Demo key={dir} label={`direction="${dir}"`}>
              <FadeIn direction={dir} duration={700} distance={30}>
                <Tag color={C.purple}>{`FadeIn ${dir}`}</Tag>
              </FadeIn>
            </Demo>
          ))}
        </div>

        <div style={{ marginTop: 80 }}><SectionTitle>FadeOut</SectionTitle></div>
        <Demo label='visible={true/false} — clique pour basculer'>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
            <button
              onClick={() => setFadeOutVisible(v => !v)}
              style={{ padding: "8px 18px", borderRadius: 99, border: `1px solid ${C.purple}`, background: "transparent", color: C.purple, cursor: "pointer", fontSize: 13 }}
            >
              {fadeOutVisible ? "Masquer" : "Afficher"}
            </button>
            {(["up", "left", "none"] as const).map(dir => (
              <FadeOut key={dir} visible={fadeOutVisible} direction={dir} duration={500} distance={24}>
                <Tag color={C.pink}>{`FadeOut ${dir}`}</Tag>
              </FadeOut>
            ))}
          </div>
        </Demo>

        <div style={{ marginTop: 80 }}>
          <SectionTitle>ScrollReveal</SectionTitle>
          <p style={{ fontSize: 13, color: C.txm, marginBottom: 24 }}>Scrolle vers le bas pour déclencher les révélations.</p>
        </div>
        {(["up", "down", "left", "right"] as const).map((dir, i) => (
          <ScrollReveal key={dir} direction={dir} duration={600} distance={40} delay={i * 80} threshold={0.15}>
            <Demo label={`direction="${dir}", delay=${i * 80}ms`}>
              <Tag color={C.teal}>{`ScrollReveal ${dir}`}</Tag>
            </Demo>
          </ScrollReveal>
        ))}

        <div style={{ marginTop: 80 }}><SectionTitle>StaggerChildren</SectionTitle></div>
        <Demo label="staggerDelay=120ms, direction=up — 6 enfants">
          <StaggerChildren staggerDelay={120} direction="up" duration={500} distance={28}>
            {["!lurk", "!duel", "SUB", "RAID", "!clip", "!so"].map((t) => (
              <div key={t} style={{ display: "inline-block", marginRight: 10, marginBottom: 8 }}>
                <Tag color={C.amber}>{t}</Tag>
              </div>
            ))}
          </StaggerChildren>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>CountUp</SectionTitle></div>
        <Demo label="Statistiques animées — target différents, direction=up">
          <div style={{ display: "flex", gap: 24 }}>
            {[
              { target: 348,  label: "commandes",  color: C.purple },
              { target: 5210, label: "points",     color: C.pink   },
              { target: 12,   label: "events",     color: C.teal   },
              { target: 99,   label: "viewers",    color: C.amber  },
            ].map(({ target, label, color }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 500, color, fontFamily: "ui-monospace, monospace" }}>
                  <CountUp target={target} duration={1200} direction="up" />
                </div>
                <div style={{ fontSize: 12, color: C.txm, marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>TypeWriter</SectionTitle></div>
        <Demo label='direction="left" speed=80ms'>
          <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 18, color: C.purple }}>
            <TypeWriter text="!lurk → PixelStream se cache dans l'ombre 👻" speed={80} direction="left" />
          </div>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>Pulse</SectionTitle></div>
        <Demo label="scale et duration différents">
          <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
            <Pulse scale={1.08} duration={1800}><Tag color={C.pink}>scale 1.08 · 1.8s</Tag></Pulse>
            <Pulse scale={1.15} duration={800}><Tag color={C.red}>scale 1.15 · 0.8s</Tag></Pulse>
            <Pulse scale={1.04} duration={3000}><Tag color={C.teal}>scale 1.04 · 3s</Tag></Pulse>
          </div>
        </Demo>

        <div style={{ marginTop: 80 }}>
          <SectionTitle>FlipAny</SectionTitle>
          <p style={{ fontSize: 13, color: C.txm, marginBottom: 24 }}>Clique pour retourner.</p>
        </div>
        <Demo label='direction="horizontal" vs "vertical"'>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <FlipAny width={200} height={130} direction="horizontal"
              front={<FlipFace color={C.purple} title="Front" subtitle="horizontal" />}
              back={<FlipFace color={C.pink} title="Back" />}
            />
            <FlipAny width={200} height={130} direction="vertical"
              front={<FlipFace color={C.teal} title="Front" subtitle="vertical" />}
              back={<FlipFace color={C.amber} title="Back" />}
            />
          </div>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>InfiniteScroll</SectionTitle></div>
        <Demo label='direction="horizontal" speed=60 pauseOnHover'>
          <InfiniteScroll direction="horizontal" speed={60} pauseOnHover gap={16}>
            {["!lurk", "!duel", "!roulette", "!trivia", "SUB", "RAID", "BITS", "HYPE"].map((t, i) => (
              <Tag key={i} color={[C.purple, C.pink, C.teal, C.amber, C.red, C.blue][i % 6]}>{t}</Tag>
            ))}
          </InfiniteScroll>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>ScrollContainer</SectionTitle></div>
        <Demo label='direction="horizontal" scroll manuel'>
          <ScrollContainer direction="horizontal" style={{ height: 60 }}>
            <div style={{ display: "flex", gap: 12, padding: "4px 0" }}>
              {Array.from({ length: 20 }, (_, i) => (
                <Tag key={i} color={[C.purple, C.pink, C.teal, C.amber][i % 4]}>{`item ${i + 1}`}</Tag>
              ))}
            </div>
          </ScrollContainer>
        </Demo>

        <div style={{ marginTop: 80 }}><SectionTitle>Carousel</SectionTitle></div>
        <Demo label="autoPlay=5s, showDots, showButtons, swipe">
          <Carousel autoPlay autoPlayInterval={5000} showButtons showDots swipe infinite duration={400}>
            {[
              { title: "Commandes",   desc: "Réponses, compteurs, modération",     color: C.purple },
              { title: "Events",      desc: "Subs, raids, bits, hype trains",      color: C.pink   },
              { title: "Mini-jeux",   desc: "Duels, roulette, trivia, giveaways",  color: C.teal   },
              { title: "OBS & VTube", desc: "Scènes, sons, expressions avatar",   color: C.amber  },
            ].map(({ title, desc, color }) => (
              <div key={title} style={{ textAlign: "center", padding: "32px 24px" }}>
                <div style={{ fontSize: 22, fontWeight: 500, color, marginBottom: 8 }}>{title}</div>
                <div style={{ fontSize: 14, color: C.txm }}>{desc}</div>
              </div>
            ))}
          </Carousel>
        </Demo>

        <div style={{ marginTop: 80 }}>
          <SectionTitle>Parallax</SectionTitle>
          <p style={{ fontSize: 13, color: C.txm, marginBottom: 24 }}>Scrolle pour voir les éléments dériver.</p>
        </div>
        <Demo label="factor 0.1 · 0.3 · 0.5">
          <div style={{ height: 240, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "space-around" }}>
            {([{ factor: 0.1, color: C.teal }, { factor: 0.3, color: C.purple }, { factor: 0.5, color: C.pink }] as const).map(({ factor, color }) => (
              <Parallax key={factor} factor={factor} direction="vertical">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 72, height: 72, borderRadius: 14, border: `2px solid ${color}`, background: `${color}18`, boxShadow: `0 0 20px ${color}55` }} />
                  <Tag color={color}>{`×${factor}`}</Tag>
                </div>
              </Parallax>
            ))}
          </div>
        </Demo>

        <div style={{ marginTop: 120, textAlign: "center", paddingBottom: 64 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 32 }} />
          <a href="/" style={{ fontSize: 12, color: C.txm, textDecoration: "none" }}>← Back to home</a>
        </div>

      </div>
    </div>
  );
}
