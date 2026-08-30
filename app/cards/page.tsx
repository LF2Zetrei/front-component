'use client'

import { useTheme } from "@/context/ThemeContext"
import { toCSS } from "@/lib/colors"
import { Card } from "@/components/cards/Card"
import { Button } from "@/components/buttons/Button"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
  pink:   "#FF6EC7",
  teal:   "#4DD9AC",
  amber:  "#FFB347",
  red:    "#FF4D5A",
  blue:   "#5AC8FF",
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div style={{ marginBottom: 24, marginTop: 64 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
        Card.tsx
      </p>
      <h2 style={{ fontSize: 22, fontWeight: 500, color: C.tx, margin: 0 }}>{children}</h2>
      <div style={{ height: 1, background: `linear-gradient(90deg, ${C.purple}55, transparent)`, marginTop: 10 }} />
    </div>
  )
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 12, color: C.txm, marginBottom: 12, marginTop: 20, fontFamily: "ui-monospace, monospace" }}>
      {children}
    </p>
  )
}

function Grid({ children, min = 220 }: { children: React.ReactNode; min?: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 16, marginBottom: 8 }}>
      {children}
    </div>
  )
}

export default function CardsTestPage() {
  const { themeName, setThemeName, theme } = useTheme()
  // default/elevated card surfaces follow the live theme, so their text must too —
  // outlined/ghost stay transparent over the page's fixed dark chrome and keep C.tx/C.txm
  const ctx = toCSS(theme.text)
  const ctxm = toCSS(theme.textMuted)

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.tx, fontFamily: "system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{
        background: C.bg2,
        borderBottom: `1px solid ${C.brd}`,
        padding: "18px 48px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}>
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Card.tsx</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          default · elevated · outlined · ghost
        </span>
        <Button
          variant="outline"
          size="sm"
          icon="Sun"
          onClick={() => setThemeName(themeName === 'dark' ? 'light' : 'dark')}
        >
          {themeName === 'dark' ? 'Light' : 'Dark'}
        </Button>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 32px 120px" }}>

        {/* ── VARIANTS ─────────────────────────────────────── */}
        <SectionTitle>Variants</SectionTitle>
        <Sub>variant=&quot;default&quot; | &quot;elevated&quot; | &quot;outlined&quot; | &quot;ghost&quot;</Sub>
        <Grid>
          <Card variant="default">
            <p style={{ margin: 0, fontWeight: 500, color: ctx }}>Default</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: ctxm }}>background + bordure fine</p>
          </Card>
          <Card variant="elevated">
            <p style={{ margin: 0, fontWeight: 500, color: ctx }}>Elevated</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: ctxm }}>box-shadow, pas de bordure</p>
          </Card>
          <Card variant="outlined">
            <p style={{ margin: 0, fontWeight: 500 }}>Outlined</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: C.txm }}>fond transparent, bordure colorée</p>
          </Card>
          <Card variant="ghost">
            <p style={{ margin: 0, fontWeight: 500 }}>Ghost</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: C.txm }}>aucun fond, aucune bordure</p>
          </Card>
        </Grid>

        {/* ── HEADER / FOOTER ──────────────────────────────── */}
        <SectionTitle>Header / Footer</SectionTitle>
        <Sub>header / footer — tous les variants</Sub>
        <Grid>
          <Card
            variant="default"
            header={<span style={{ fontSize: 11, color: C.purple, textTransform: "uppercase", letterSpacing: 1 }}>Header</span>}
            footer={<span style={{ fontSize: 12, color: C.txm }}>Footer · il y a 2h</span>}
          >
            <p style={{ margin: "8px 0", fontWeight: 500, color: ctx }}>Carte avec header et footer</p>
          </Card>
          <Card
            variant="elevated"
            header={<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.purple }} />
              <span style={{ fontWeight: 500, color: ctx }}>PixelStream</span>
            </div>}
          >
            <p style={{ margin: "8px 0 0", fontSize: 13, color: ctxm }}>Header seul, sans footer</p>
          </Card>
          <Card
            variant="outlined"
            footer={
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: C.txm }}>3 commentaires</span>
                <span style={{ fontSize: 12, color: C.teal }}>+12</span>
              </div>
            }
          >
            <p style={{ margin: 0, fontWeight: 500 }}>Footer seul, sans header</p>
          </Card>
        </Grid>

        {/* ── PADDING / RADIUS ─────────────────────────────── */}
        <SectionTitle>Padding & Radius</SectionTitle>
        <Sub>padding personnalisé</Sub>
        <Grid>
          <Card variant="default" padding={8}>
            <p style={{ margin: 0, fontSize: 13, color: ctx }}>padding=8</p>
          </Card>
          <Card variant="default" padding={20}>
            <p style={{ margin: 0, fontSize: 13, color: ctx }}>padding=20 (défaut)</p>
          </Card>
          <Card variant="default" padding={40}>
            <p style={{ margin: 0, fontSize: 13, color: ctx }}>padding=40</p>
          </Card>
          <Card variant="default" padding="24px 48px">
            <p style={{ margin: 0, fontSize: 13, color: ctx }}>padding=&quot;24px 48px&quot;</p>
          </Card>
        </Grid>

        <Sub>radius personnalisé</Sub>
        <Grid>
          <Card variant="outlined" radius={0}>
            <p style={{ margin: 0, fontSize: 13 }}>radius=0</p>
          </Card>
          <Card variant="outlined" radius={12}>
            <p style={{ margin: 0, fontSize: 13 }}>radius=12 (défaut)</p>
          </Card>
          <Card variant="outlined" radius={24}>
            <p style={{ margin: 0, fontSize: 13 }}>radius=24</p>
          </Card>
          <Card variant="outlined" radius="50%" style={{ aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: 13 }}>radius=&quot;50%&quot;</p>
          </Card>
        </Grid>

        {/* ── CLIQUABLE / LIEN ─────────────────────────────── */}
        <SectionTitle>Cliquable & lien</SectionTitle>
        <Sub>onClick — curseur pointer + lift au hover/active</Sub>
        <Grid>
          <Card variant="default" onClick={() => alert('Card cliquée !')}>
            <p style={{ margin: 0, fontWeight: 500, color: ctx }}>onClick</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: ctxm }}>clique-moi</p>
          </Card>
          <Card variant="elevated" onClick={() => alert('Elevated cliquée !')}>
            <p style={{ margin: 0, fontWeight: 500, color: ctx }}>onClick + elevated</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: ctxm }}>lift au survol</p>
          </Card>
        </Grid>

        <Sub>href — rendu en &lt;a&gt;</Sub>
        <Grid>
          <Card variant="outlined" href="https://example.com" target="_blank" rel="noopener noreferrer">
            <p style={{ margin: 0, fontWeight: 500 }}>Lien externe</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: C.txm }}>href=&quot;https://example.com&quot;</p>
          </Card>
          <Card variant="ghost" href="#">
            <p style={{ margin: 0, fontWeight: 500 }}>Lien interne (#)</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: C.txm }}>variant ghost cliquable</p>
          </Card>
        </Grid>

        {/* ── CAS RÉELS ────────────────────────────────────── */}
        <SectionTitle>Exemples de cas réels</SectionTitle>

        <Sub>profil streamer</Sub>
        <Grid min={260}>
          <Card
            variant="elevated"
            header={
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(120deg, ${C.purple}, ${C.pink})` }} />
                <div>
                  <p style={{ margin: 0, fontWeight: 500, color: ctx }}>PixelStream</p>
                  <p style={{ margin: 0, fontSize: 12, color: ctxm }}>en ligne · 1.2k viewers</p>
                </div>
              </div>
            }
            footer={
              <div style={{ display: "flex", gap: 8 }}>
                <Button variant="primary" size="sm">Suivre</Button>
                <Button variant="ghost" size="sm">Ignorer</Button>
              </div>
            }
          >
            <p style={{ margin: "8px 0 0", fontSize: 13, color: ctx }}>Speedrun Hollow Knight % any — !duel ouvert</p>
          </Card>

          <Card
            variant="default"
            header={<span style={{ fontSize: 11, color: C.amber, textTransform: "uppercase", letterSpacing: 1 }}>Notification</span>}
          >
            <p style={{ margin: "8px 0 0", fontWeight: 500, color: ctx }}>🎉 RAID de StellaPlays</p>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: ctxm }}>88 viewers rejoignent le stream</p>
          </Card>

          <Card variant="outlined" onClick={() => alert('Voir les stats')}>
            <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
              {[{ label: "followers", value: "1 248", color: C.purple }, { label: "subs", value: "87", color: C.pink }, { label: "bits", value: "5 210", color: C.teal }].map(({ label, value, color }) => (
                <div key={label}>
                  <div style={{ fontSize: 18, fontWeight: 600, color, fontFamily: "ui-monospace, monospace" }}>{value}</div>
                  <div style={{ fontSize: 11, color: C.txm }}>{label}</div>
                </div>
              ))}
            </div>
          </Card>
        </Grid>

        <Sub>grille de pricing</Sub>
        <Grid min={220}>
          {[
            { name: "Free", price: "0€", color: C.txm, variant: "outlined" as const },
            { name: "Pro", price: "9€/mo", color: C.purple, variant: "elevated" as const },
            { name: "Studio", price: "29€/mo", color: C.pink, variant: "elevated" as const },
          ].map(({ name, price, color, variant }) => (
            <Card
              key={name}
              variant={variant}
              header={<span style={{ fontWeight: 600, color }}>{name}</span>}
              footer={<Button variant={variant === "elevated" ? "primary" : "outline"} size="sm">Choisir</Button>}
            >
              <p style={{ margin: "8px 0 0", fontSize: 24, fontWeight: 600, color: variant === "elevated" ? ctx : C.tx }}>{price}</p>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: variant === "elevated" ? ctxm : C.txm }}>commandes, events, mini-jeux</p>
            </Card>
          ))}
        </Grid>

        <Sub>liste compacte (ghost, sans bordure)</Sub>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {["nekoStream a raché", "PixelFan gagne le duel", "ZeroRogue !lurk", "mira_tv SUB x3"].map((t) => (
            <Card key={t} variant="ghost" padding="10px 14px" onClick={() => {}}>
              <p style={{ margin: 0, fontSize: 13, color: C.tx }}>{t}</p>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Card.tsx · default · elevated · outlined · ghost · header · footer · href · onClick
          </p>
        </div>

      </div>
    </div>
  )
}
