'use client'
import { useState } from 'react'
import { useTheme } from "@/context/ThemeContext"
import { NavBar } from "@/components/navBars/NavBar"
import { Button } from "@/components/buttons/Button"
import { Badge } from "@/components/badges/Badges"
import { Toggle } from "@/components/buttons/Toggle"
import { Tooltip } from "@/components/tooltips/ToolTips"

// ── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  bg3:    "#1A1233",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function SectionTitle({ file, children }: { file: string; children: string }) {
  return (
    <div style={{ marginBottom: 24, marginTop: 64 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
        {file}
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

// Boîte qui montre une NavBar sans qu'elle colle aux bords
function NavDemo({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ border: `1px solid ${C.brd}`, borderRadius: 12, overflow: 'hidden' }}>
      {children}
    </div>
  )
}

// Boîte qui montre une NavBar verticale avec un faux contenu à droite
function SidebarDemo({ children, contentLabel = "Contenu" }: { children: React.ReactNode; contentLabel?: string }) {
  return (
    <div style={{ border: `1px solid ${C.brd}`, borderRadius: 12, overflow: 'hidden', display: 'flex', height: 280 }}>
      {children}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: C.bg3,
        color: C.txm,
        fontSize: 12,
        fontFamily: 'ui-monospace, monospace',
      }}>
        {contentLabel}
      </div>
    </div>
  )
}

// Lien de nav stylisé
function NavLink({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <button style={{
      padding: '6px 12px',
      borderRadius: 8,
      border: 'none',
      background: active ? 'rgba(155,109,255,.2)' : 'transparent',
      color: active ? C.purple : C.txm,
      fontSize: 13,
      fontWeight: active ? 500 : 400,
      cursor: 'pointer',
      transition: 'all .15s ease',
    }}>
      {children}
    </button>
  )
}

// Lien de sidebar
function SideLink({ children, active = false, icon = '○' }: { children: React.ReactNode; active?: boolean; icon?: string }) {
  return (
    <button style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 12px',
      borderRadius: 8,
      border: 'none',
      background: active ? 'rgba(155,109,255,.2)' : 'transparent',
      color: active ? C.purple : C.txm,
      fontSize: 13,
      fontWeight: active ? 500 : 400,
      cursor: 'pointer',
      textAlign: 'left',
      width: '100%',
    }}>
      <span style={{ fontSize: 14 }}>{icon}</span>
      {children}
    </button>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function NavBarsTestPage() {
  const { themeName, setThemeName } = useTheme()
  const [darkMode, setDarkMode] = useState(false)
  const [notifs, setNotifs] = useState(true)

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.tx, fontFamily: "system-ui, sans-serif" }}>

      {/* Header fixe — NavBar réelle qui sert aussi de démo sticky */}
      <NavBar bordered gap={12} style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <NavBar.Brand>
          <div style={{
            width: 26, height: 26, borderRadius: 6,
            background: `linear-gradient(135deg, ${C.purple}, #6B3FD4)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#fff',
          }}>C</div>
          <span style={{ fontWeight: 600, fontSize: 14, color: C.tx }}>CatBut — NavBar</span>
        </NavBar.Brand>

        <NavBar.Spacer />

        <NavBar.Group gap={4}>
          <NavLink>Docs</NavLink>
          <NavLink active>Composants</NavLink>
          <NavLink>Exemples</NavLink>
        </NavBar.Group>

        <NavBar.Separator />

        <NavBar.Group gap={8}>
          <Badge variant="success" appearance="neon" size="sm" dot>v1.0</Badge>
          <Button
            variant="ghost"
            size="sm"
            icon={themeName === 'dark' ? 'Sun' : 'Moon'}
            onClick={() => setThemeName(themeName === 'dark' ? 'light' : 'dark')}
          />
        </NavBar.Group>
      </NavBar>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 32px 120px" }}>

        {/* ── HORIZONTAL ─────────────────────────────────────────────────── */}
        <SectionTitle file="NavBar.tsx">NavBar horizontale — topbar / header</SectionTitle>

        <Sub>Basique — Brand + Spacer + Group</Sub>
        <NavDemo>
          <NavBar>
            <NavBar.Brand>
              <span style={{ fontWeight: 700, fontSize: 15, color: C.purple }}>MyApp</span>
            </NavBar.Brand>
            <NavBar.Spacer />
            <NavBar.Group>
              <NavLink>Accueil</NavLink>
              <NavLink active>Blog</NavLink>
              <NavLink>Contact</NavLink>
            </NavBar.Group>
          </NavBar>
        </NavDemo>

        <Sub>Avec Separator entre Brand, navigation et actions</Sub>
        <NavDemo>
          <NavBar gap={12}>
            <NavBar.Brand>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `linear-gradient(135deg, ${C.purple}, #6B3FD4)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700, color: '#fff',
              }}>A</div>
              <span style={{ fontWeight: 600, fontSize: 13, color: C.tx }}>Acme</span>
            </NavBar.Brand>

            <NavBar.Separator />

            <NavBar.Group gap={4}>
              <NavLink>Dashboard</NavLink>
              <NavLink active>Projets</NavLink>
              <NavLink>Équipe</NavLink>
              <NavLink>Paramètres</NavLink>
            </NavBar.Group>

            <NavBar.Spacer />

            <NavBar.Group gap={8}>
              <Tooltip content="Notifications activées" position="bottom">
                <Button variant="ghost" size="sm" icon="Bell" />
              </Tooltip>
              <Tooltip content="Votre profil" position="bottom">
                <Button variant="secondary" size="sm" icon="User">Profil</Button>
              </Tooltip>
            </NavBar.Group>
          </NavBar>
        </NavDemo>

        <Sub>Composants UI dans la NavBar — Toggle + Badge</Sub>
        <NavDemo>
          <NavBar gap={12}>
            <NavBar.Brand>
              <span style={{ fontWeight: 600, fontSize: 13, color: C.tx }}>Settings</span>
            </NavBar.Brand>
            <NavBar.Spacer />
            <NavBar.Group gap={16}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, color: C.txm }}>Notifications</span>
                <Toggle checked={notifs} onChange={setNotifs} size="sm" aria-label="Notifications" />
              </div>
              <NavBar.Separator />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, color: C.txm }}>Dark mode</span>
                <Toggle checked={darkMode} onChange={setDarkMode} size="sm" aria-label="Dark mode" />
              </div>
              <NavBar.Separator />
              <Badge variant="warning" appearance="ticket" size="sm">bêta</Badge>
            </NavBar.Group>
          </NavBar>
        </NavDemo>

        <Sub>bordered=false — navbar flottante sans bordure (ex: hero overlay)</Sub>
        <NavDemo>
          <div style={{
            background: `linear-gradient(135deg, #1A1233, #130E28)`,
            padding: 0,
          }}>
            <NavBar bordered={false} style={{ background: 'transparent' }}>
              <NavBar.Brand>
                <span style={{ fontWeight: 700, fontSize: 16, color: '#fff', letterSpacing: -0.5 }}>Studio</span>
              </NavBar.Brand>
              <NavBar.Spacer />
              <NavBar.Group gap={4}>
                <NavLink>Œuvres</NavLink>
                <NavLink active>À propos</NavLink>
              </NavBar.Group>
              <Button variant="primary" size="sm">Nous contacter</Button>
            </NavBar>
            <div style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'rgba(240,235,255,.3)', fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>
                zone hero
              </span>
            </div>
          </div>
        </NavDemo>

        <Sub>padding personnalisé</Sub>
        <NavDemo>
          <NavBar padding="8px 16px" gap={8}>
            <NavBar.Brand>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.txm }}>compact (padding 8 16)</span>
            </NavBar.Brand>
            <NavBar.Spacer />
            <Button size="sm" variant="ghost" icon="Settings" />
            <Button size="sm" variant="ghost" icon="Search" />
          </NavBar>
        </NavDemo>

        {/* ── VERTICAL ───────────────────────────────────────────────────── */}
        <SectionTitle file="NavBar.tsx">NavBar verticale — sidebar / drawer</SectionTitle>

        <Sub>Sidebar basique — direction=&quot;vertical&quot;</Sub>
        <SidebarDemo>
          <NavBar direction="vertical" style={{ width: 180 }}>
            <NavBar.Brand style={{ marginBottom: 8 }}>
              <span style={{ fontWeight: 700, color: C.purple }}>App</span>
            </NavBar.Brand>

            <NavBar.Group gap={2}>
              <SideLink icon="⊞" active>Dashboard</SideLink>
              <SideLink icon="📁">Projets</SideLink>
              <SideLink icon="👥">Équipe</SideLink>
              <SideLink icon="💬">Messages</SideLink>
            </NavBar.Group>

            <NavBar.Spacer />

            <NavBar.Separator />

            <NavBar.Group gap={2} style={{ marginTop: 8 }}>
              <SideLink icon="⚙️">Paramètres</SideLink>
            </NavBar.Group>
          </NavBar>
        </SidebarDemo>

        <Sub>Sidebar avec sections séparées + badges</Sub>
        <SidebarDemo contentLabel="Zone principale">
          <NavBar direction="vertical" style={{ width: 200 }}>
            <NavBar.Brand style={{ marginBottom: 12 }}>
              <div style={{
                width: 24, height: 24, borderRadius: 6,
                background: `linear-gradient(135deg, ${C.purple}, #6B3FD4)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: '#fff',
              }}>C</div>
              <span style={{ fontWeight: 600, fontSize: 13, color: C.tx }}>CatBut</span>
            </NavBar.Brand>

            <NavBar.Group gap={2}>
              <p style={{ fontSize: 10, color: C.txm, padding: '0 12px', margin: '4px 0 2px', letterSpacing: 0.8, textTransform: 'uppercase' }}>Navigation</p>
              <SideLink icon="○" active>Accueil</SideLink>
              <SideLink icon="○">Composants</SideLink>
              <SideLink icon="○">Docs</SideLink>
            </NavBar.Group>

            <NavBar.Separator />

            <NavBar.Group gap={2}>
              <p style={{ fontSize: 10, color: C.txm, padding: '0 12px', margin: '4px 0 2px', letterSpacing: 0.8, textTransform: 'uppercase' }}>Ressources</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0' }}>
                <SideLink icon="○">Changelog</SideLink>
                <Badge variant="success" appearance="neon" size="sm" style={{ marginRight: 8 }}>new</Badge>
              </div>
              <SideLink icon="○">GitHub</SideLink>
            </NavBar.Group>

            <NavBar.Spacer />
            <NavBar.Separator />

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px 0' }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: `linear-gradient(135deg, ${C.purple}, #3F1FA8)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 600, color: '#fff', flexShrink: 0,
              }}>L</div>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: 12, fontWeight: 500, color: C.tx, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Lucas F.</p>
                <p style={{ fontSize: 10, color: C.txm, margin: 0 }}>admin</p>
              </div>
            </div>
          </NavBar>
        </SidebarDemo>

        <Sub>Sidebar compacte — icônes seules (gap=0, padding réduit)</Sub>
        <SidebarDemo contentLabel="Contenu">
          <NavBar direction="vertical" gap={4} padding="16px 8px" style={{ width: 52, alignItems: 'center' }}>
            <Tooltip content="Accueil" position="right">
              <Button variant="primary" size="sm" icon="House" />
            </Tooltip>
            <Tooltip content="Projets" position="right">
              <Button variant="ghost" size="sm" icon="Folder" />
            </Tooltip>
            <Tooltip content="Messages" position="right">
              <Button variant="ghost" size="sm" icon="MessageCircle" />
            </Tooltip>
            <NavBar.Spacer />
            <NavBar.Separator />
            <Tooltip content="Paramètres" position="right">
              <Button variant="ghost" size="sm" icon="Settings" />
            </Tooltip>
          </NavBar>
        </SidebarDemo>

        {/* ── PROPS ──────────────────────────────────────────────────────── */}
        <SectionTitle file="NavBar.tsx">Sous-composants — Brand · Group · Spacer · Separator</SectionTitle>

        <Sub>NavBar.Spacer — pousse tout ce qui suit vers l&apos;extrémité opposée</Sub>
        <NavDemo>
          <NavBar>
            <span style={{ fontSize: 12, color: C.txm }}>gauche</span>
            <NavBar.Spacer />
            <span style={{ fontSize: 12, color: C.txm }}>milieu (relatif)</span>
            <NavBar.Spacer />
            <span style={{ fontSize: 12, color: C.txm }}>droite</span>
          </NavBar>
        </NavDemo>

        <Sub>NavBar.Separator — trait perpendiculaire au flux</Sub>
        <NavDemo>
          <NavBar gap={16}>
            <span style={{ fontSize: 12, color: C.txm }}>Section A</span>
            <NavBar.Separator />
            <span style={{ fontSize: 12, color: C.txm }}>Section B</span>
            <NavBar.Separator />
            <span style={{ fontSize: 12, color: C.txm }}>Section C</span>
          </NavBar>
        </NavDemo>

        <Sub>NavBar.Brand — flexShrink: 0 garanti (le logo ne se compresse jamais)</Sub>
        <NavDemo>
          <NavBar>
            <NavBar.Brand>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: C.purple }} />
              <span style={{ fontWeight: 700, fontSize: 14, color: C.tx }}>Brand qui ne rétrécit pas</span>
            </NavBar.Brand>
            <NavBar.Spacer />
            {/* Beaucoup d'éléments pour forcer la compression */}
            {Array.from({ length: 6 }, (_, i) => (
              <NavLink key={i}>Item {i + 1}</NavLink>
            ))}
          </NavBar>
        </NavDemo>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · NavBar · Brand · Group · Spacer · Separator · horizontal · vertical
          </p>
        </div>

      </div>
    </div>
  )
}
