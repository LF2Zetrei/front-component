'use client'

import { useState } from "react"
import { Button } from "@/components/buttons/Button"
import type { IconName } from "@/lib/icons"
import { useTheme } from "@/context/ThemeContext"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div style={{ marginBottom: 24, marginTop: 64 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
        Button.tsx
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

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 8 }}>
      {children}
    </div>
  )
}

function Card({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div style={{
      background: C.bg2,
      border: `1px solid ${C.brd}`,
      borderRadius: 10,
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 16,
    }}>
      <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", margin: 0 }}>{label}</p>
      {children}
    </div>
  )
}

export default function ButtonsTestPage() {
  const { themeName, setThemeName } = useTheme()
  const [loading, setLoading] = useState(false)

  function simulateLoading() {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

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
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Button.tsx</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          primary · secondary · ghost · outline · danger · icon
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
        <Sub>variant=&quot;primary&quot; | &quot;secondary&quot; | &quot;ghost&quot; | &quot;outline&quot; | &quot;danger&quot;</Sub>
        <Row>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Danger</Button>
        </Row>

        {/* ── SIZES ────────────────────────────────────────── */}
        <SectionTitle>Sizes</SectionTitle>

        <Sub>size=&quot;sm&quot; | &quot;md&quot; | &quot;lg&quot; | &quot;xl&quot; — variant primary</Sub>
        <Row>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="primary" size="xl">X-Large</Button>
        </Row>

        <Sub>size=&quot;sm&quot; | &quot;md&quot; | &quot;lg&quot; | &quot;xl&quot; — variant outline</Sub>
        <Row>
          <Button variant="outline" size="sm">Small</Button>
          <Button variant="outline" size="md">Medium</Button>
          <Button variant="outline" size="lg">Large</Button>
          <Button variant="outline" size="xl">X-Large</Button>
        </Row>

        {/* ── ICONS ────────────────────────────────────────── */}
        <SectionTitle>Avec icône</SectionTitle>

        <Sub>iconPosition=&quot;left&quot; (défaut)</Sub>
        <Row>
          <Button variant="primary"   icon="Plus"      >Nouveau</Button>
          <Button variant="secondary" icon="Search"    >Rechercher</Button>
          <Button variant="outline"   icon="Download"  >Télécharger</Button>
          <Button variant="ghost"     icon="Settings"  >Paramètres</Button>
          <Button variant="danger"    icon="Trash2"    >Supprimer</Button>
        </Row>

        <Sub>iconPosition=&quot;right&quot;</Sub>
        <Row>
          <Button variant="primary"   icon="ArrowRight"  iconPosition="right">Continuer</Button>
          <Button variant="secondary" icon="ChevronDown" iconPosition="right">Afficher</Button>
          <Button variant="outline"   icon="ExternalLink" iconPosition="right">Ouvrir</Button>
          <Button variant="ghost"     icon="ChevronRight" iconPosition="right">Voir plus</Button>
        </Row>

        <Sub>icônes à différentes tailles</Sub>
        <Row>
          <Button variant="primary" icon="Star" size="sm">Small</Button>
          <Button variant="primary" icon="Star" size="md">Medium</Button>
          <Button variant="primary" icon="Star" size="lg">Large</Button>
          <Button variant="primary" icon="Star" size="xl">X-Large</Button>
        </Row>

        {/* ── ICON VARIANT ─────────────────────────────────── */}
        <SectionTitle>Variante &quot;icon&quot; (bouton circulaire)</SectionTitle>

        <Sub>variant=&quot;icon&quot; — toutes les tailles</Sub>
        <Row>
          <Button variant="icon" size="sm" icon="Plus" />
          <Button variant="icon" size="md" icon="Search" />
          <Button variant="icon" size="lg" icon="Settings" />
          <Button variant="icon" size="xl" icon="Star" />
        </Row>

        <Sub>variant=&quot;icon&quot; — différentes icônes (md)</Sub>
        <Row>
          <Button variant="icon" icon="Plus" />
          <Button variant="icon" icon="Trash2" />
          <Button variant="icon" icon="Download" />
          <Button variant="icon" icon="Pencil" />
          <Button variant="icon" icon="Bell" />
          <Button variant="icon" icon="Heart" />
          <Button variant="icon" icon="Share2" />
          <Button variant="icon" icon="ArrowLeft" />
          <Button variant="icon" icon="X" />
          <Button variant="icon" icon="Check" />
        </Row>

        {/* ── ÉTATS ────────────────────────────────────────── */}
        <SectionTitle>États</SectionTitle>

        <Sub>disabled={true} — tous les variants</Sub>
        <Row>
          <Button variant="primary"   disabled>Primary</Button>
          <Button variant="secondary" disabled>Secondary</Button>
          <Button variant="ghost"     disabled>Ghost</Button>
          <Button variant="outline"   disabled>Outline</Button>
          <Button variant="danger"    disabled>Danger</Button>
          <Button variant="icon"      disabled icon="Settings" />
        </Row>

        <Sub>isLoading={true} — tous les variants</Sub>
        <Row>
          <Button variant="primary"   isLoading>Primary</Button>
          <Button variant="secondary" isLoading>Secondary</Button>
          <Button variant="ghost"     isLoading>Ghost</Button>
          <Button variant="outline"   isLoading>Outline</Button>
          <Button variant="danger"    isLoading>Danger</Button>
          <Button variant="icon"      isLoading icon="Settings" />
        </Row>

        <Sub>isLoading simulé au clic (2s)</Sub>
        <Row>
          <Button variant="primary" icon="Upload" isLoading={loading} onClick={simulateLoading}>
            {loading ? "Envoi…" : "Envoyer"}
          </Button>
        </Row>

        {/* ── CAS RÉELS ────────────────────────────────────── */}
        <SectionTitle>Exemples de cas réels</SectionTitle>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>

          <Card label="Formulaire — actions principales">
            <Row>
              <Button variant="primary" icon="Save">Enregistrer</Button>
              <Button variant="ghost">Annuler</Button>
            </Row>
          </Card>

          <Card label="Dialogue de confirmation — danger">
            <Row>
              <Button variant="danger" icon="Trash2">Supprimer</Button>
              <Button variant="outline">Garder</Button>
            </Row>
          </Card>

          <Card label="Barre d'outils — icônes">
            <Row>
              <Button variant="icon" icon="Bold" size="sm" />
              <Button variant="icon" icon="Italic" size="sm" />
              <Button variant="icon" icon="Underline" size="sm" />
              <Button variant="icon" icon="TextAlignStart" size="sm" />
              <Button variant="icon" icon="TextAlignCenter" size="sm" />
              <Button variant="icon" icon="TextAlignEnd" size="sm" />
            </Row>
          </Card>

          <Card label="Navigation — CTA">
            <Button variant="primary" icon="ArrowRight" iconPosition="right" size="lg">
              Commencer maintenant
            </Button>
          </Card>

          <Card label="Icône inconnue — fallback HelpCircle">
            <Row>
              <Button variant="secondary" icon={"ThisIconDoesNotExist" as IconName}>Fallback</Button>
            </Row>
          </Card>

          <Card label="Outline + icon XL">
            <Button variant="outline" size="xl" icon="Rocket" iconPosition="right">
              Lancer le projet
            </Button>
          </Card>

        </div>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Button.tsx · primary · secondary · ghost · outline · danger · icon · sm · md · lg · xl
          </p>
        </div>

      </div>
    </div>
  )
}
