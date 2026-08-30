'use client'

import { useState } from "react"
import { useTheme } from "@/context/ThemeContext"
import { Input } from "@/components/inputs/Inputs"
import type { IconName } from "@/lib/icons"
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
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div style={{ marginBottom: 24, marginTop: 64 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
        Input.tsx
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

function Col({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 8 }}>
      {children}
    </div>
  )
}

function Grid({ children, min = 300 }: { children: React.ReactNode; min?: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 16, marginBottom: 8 }}>
      {children}
    </div>
  )
}

export default function InputsTestPage() {
  const { themeName, setThemeName } = useTheme()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [search, setSearch] = useState("")
  const [username, setUsername] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const emailError = submitted && !email.includes("@") ? "Adresse email invalide" : undefined
  const usernameError = submitted && username.length < 3 ? "3 caractères minimum" : undefined
  const usernameSuccess = submitted && username.length >= 3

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
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Input.tsx</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          default · outlined · ghost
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

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 32px 120px" }}>

        {/* ── VARIANTS ─────────────────────────────────────── */}
        <SectionTitle>Variants</SectionTitle>
        <Sub>variant=&quot;default&quot; | &quot;outlined&quot; | &quot;ghost&quot;</Sub>
        <Col>
          <Input variant="default"  label="Default"  placeholder="Texte ici…" />
          <Input variant="outlined" label="Outlined" placeholder="Texte ici…" />
          <Input variant="ghost"    label="Ghost"    placeholder="Texte ici…" />
        </Col>

        {/* ── SIZES ────────────────────────────────────────── */}
        <SectionTitle>Sizes</SectionTitle>
        <Sub>size=&quot;sm&quot; | &quot;md&quot; | &quot;lg&quot;</Sub>
        <Col>
          <Input size="sm" label="Small"  placeholder="sm — 11px" />
          <Input size="md" label="Medium" placeholder="md — 13px (défaut)" />
          <Input size="lg" label="Large"  placeholder="lg — 14px" />
        </Col>

        {/* ── ICÔNES ───────────────────────────────────────── */}
        <SectionTitle>Icônes</SectionTitle>
        <Sub>icon (gauche) — iconRight (droite)</Sub>
        <Col>
          <Input icon={"Search" as IconName}      label="Recherche"       placeholder="Rechercher…" />
          <Input icon={"User" as IconName}         label="Utilisateur"     placeholder="@pseudo" />
          <Input icon={"Mail" as IconName}         label="Email"           placeholder="nom@exemple.com" />
          <Input icon={"Lock" as IconName}         iconRight={"Eye" as IconName} label="Mot de passe" placeholder="••••••••" type="password" />
          <Input iconRight={"Globe" as IconName}   label="Site web"        placeholder="https://…" />
          <Input icon={"Tag" as IconName} size="sm" label="Tag (sm)" placeholder="tag…" />
          <Input icon={"Tag" as IconName} size="lg" label="Tag (lg)" placeholder="tag…" />
        </Col>

        {/* ── MOT DE PASSE ─────────────────────────────────── */}
        <SectionTitle>Mot de passe (isPassword)</SectionTitle>
        <Sub>isPassword — toggle Eye/EyeOff automatique</Sub>
        <Col>
          <Input
            isPassword
            label="Mot de passe"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <Input
            isPassword
            variant="outlined"
            size="lg"
            label="Mot de passe (outlined lg)"
            placeholder="Saisir le mot de passe"
          />
        </Col>

        {/* ── ÉTATS ────────────────────────────────────────── */}
        <SectionTitle>États</SectionTitle>
        <Sub>error / success / hint / disabled / readOnly</Sub>
        <Col>
          <Input label="Erreur"   error="Ce champ est requis"        placeholder="Texte ici…" />
          <Input label="Succès"   success                             placeholder="Validé !" defaultValue="nom_valide" />
          <Input label="Hint"     hint="Entre 3 et 20 caractères"    placeholder="Texte ici…" />
          <Input label="Disabled" disabled                            placeholder="Champ désactivé" />
          <Input label="ReadOnly" readOnly defaultValue="Valeur fixe" />
        </Col>

        <Sub>combinaisons error + icône</Sub>
        <Grid>
          <Input icon={"Mail" as IconName}  label="Email"           placeholder="nom@ex.com" error="Email invalide" />
          <Input icon={"User" as IconName}  label="Pseudo"          placeholder="@pseudo"    success defaultValue="pixelstream" />
        </Grid>

        {/* ── TYPES HTML ───────────────────────────────────── */}
        <SectionTitle>Types HTML natifs</SectionTitle>
        <Sub>type=&quot;number&quot; | &quot;date&quot; | &quot;color&quot; | &quot;range&quot; | &quot;url&quot;</Sub>
        <Grid>
          <Input type="number" label="Nombre"     placeholder="0" min={0} max={100} />
          <Input type="date"   label="Date"       />
          <Input type="color"  label="Couleur"    defaultValue="#9B6DFF" />
          <Input type="url"    label="URL"        placeholder="https://…" icon={"Globe" as IconName} />
          <Input type="email"  label="Email"      placeholder="nom@exemple.com" icon={"Mail" as IconName} />
        </Grid>

        {/* ── CAS RÉELS ────────────────────────────────────── */}
        <SectionTitle>Exemples de cas réels</SectionTitle>

        <Sub>barre de recherche</Sub>
        <Input
          icon={"Search" as IconName}
          variant="outlined"
          size="lg"
          placeholder="Rechercher un streamer, une commande…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <Sub>formulaire d&apos;inscription — validation</Sub>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 420 }}>
          <Input
            icon={"User" as IconName}
            label="Nom d'utilisateur"
            placeholder="@pseudo"
            hint="Entre 3 et 20 caractères"
            value={username}
            onChange={e => { setUsername(e.target.value); setSubmitted(false) }}
            error={usernameError}
            success={usernameSuccess}
          />
          <Input
            icon={"Mail" as IconName}
            label="Email"
            type="email"
            placeholder="nom@exemple.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setSubmitted(false) }}
            error={emailError}
          />
          <Input
            isPassword
            label="Mot de passe"
            placeholder="••••••••"
            hint="8 caractères minimum"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <Button
            variant="primary"
            icon="ArrowRight"
            iconPosition="right"
            onClick={() => setSubmitted(true)}
          >
            Créer le compte
          </Button>
          {submitted && !emailError && !usernameError && (
            <p style={{ fontSize: 13, color: C.teal, margin: 0 }}>✓ Formulaire valide</p>
          )}
        </div>

        <Sub>filtres de dashboard (ghost + sm)</Sub>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Input variant="ghost" size="sm" icon={"Search" as IconName} placeholder="Filtrer…" style={{ maxWidth: 180 }} />
          <Input variant="ghost" size="sm" type="date" placeholder="Date" style={{ maxWidth: 160 }} />
          <Input variant="ghost" size="sm" icon={"Tag" as IconName}    placeholder="Tag" style={{ maxWidth: 140 }} />
        </div>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Input.tsx · default · outlined · ghost · sm · md · lg · icon · error · success · hint · disabled · isPassword
          </p>
        </div>

      </div>
    </div>
  )
}
