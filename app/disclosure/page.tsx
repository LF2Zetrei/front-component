'use client'

import { useState } from "react"
import { Button } from "@/components/buttons/Button"
import { Dropdown } from "@/components/buttons/DropDown"
import { Disclosure } from "@/components/buttons/Disclosure"
import { useTheme } from "@/context/ThemeContext"
import { toCSS } from "@/lib/colors"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
  pink:   "#FF6EC7",
  teal:   "#4DD9AC",
}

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

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 24, marginBottom: 8 }}>
      {children}
    </div>
  )
}

function DemoCard({ label, children }: { label: string; children: React.ReactNode }) {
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

// Contenu générique réutilisé dans plusieurs panels de démo
function MenuPanel() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 160, padding: 6 }}>
      {['Profil', 'Paramètres', 'Notifications', 'Déconnexion'].map((item, i) => (
        <button
          key={item}
          style={{
            display: 'block',
            width: '100%',
            padding: '8px 14px',
            border: 'none',
            background: 'transparent',
            color: i === 3 ? '#FF4D5A' : C.tx,
            fontSize: 13,
            textAlign: 'left',
            cursor: 'pointer',
            borderRadius: 6,
          }}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export default function DisclosureTestPage() {
  const { themeName, setThemeName, theme } = useTheme()

  // États pour les modes contrôlés
  const [ddControlled, setDdControlled] = useState(false)
  const [discControlled, setDiscControlled] = useState(false)

  // Accordéon : un seul item ouvert à la fois
  const [accordionOpen, setAccordionOpen] = useState<number | null>(null)

  const panelBg = theme.surface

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
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Dropdown &amp; Disclosure</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          direction · trigger · controlled · closeOnOutsideClick · accordion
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

        {/* ── DROPDOWN DIRECTIONS ──────────────────────────── */}
        <SectionTitle file="DropDown.tsx">Directions</SectionTitle>
        <Sub>direction=&quot;down&quot; | &quot;up&quot; | &quot;left&quot; | &quot;right&quot; — le panel s&apos;anime depuis le trigger</Sub>

        <Row>
          {(['down', 'up', 'left', 'right'] as const).map((dir) => (
            <div key={dir} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Dropdown
                direction={dir}
                background={panelBg}
                trigger={<Button variant="outline" size="sm" iconPosition="right" icon="ChevronDown">direction=&quot;{dir}&quot;</Button>}
              >
                <div style={{ padding: 12, minWidth: 140, border: `1px solid ${C.brd}`, borderRadius: 8 }}>
                  <MenuPanel />
                </div>
              </Dropdown>
            </div>
          ))}
        </Row>

        {/* ── DROPDOWN TRIGGER ─────────────────────────────── */}
        <SectionTitle file="DropDown.tsx">Trigger — ReactNode vs render-prop</SectionTitle>
        <Sub>Le trigger accepte n&apos;importe quel ReactNode, ou une render-prop <code style={{ background: C.bg2, padding: '1px 4px', borderRadius: 3 }}>{'({ isOpen }) => ReactNode'}</code></Sub>

        <Row>

          <DemoCard label="trigger = ReactNode (bouton simple)">
            <Dropdown
              background={panelBg}
              trigger={<Button variant="primary" icon="User">Mon compte</Button>}
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, overflow: 'hidden' }}>
                <MenuPanel />
              </div>
            </Dropdown>
          </DemoCard>

          <DemoCard label="trigger = render-prop (flèche animée)">
            <Dropdown
              background={panelBg}
              trigger={({ isOpen }) => (
                <Button
                  variant="secondary"
                  icon={isOpen ? "ChevronUp" : "ChevronDown"}
                  iconPosition="right"
                >
                  {isOpen ? 'Fermer' : 'Ouvrir'}
                </Button>
              )}
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, overflow: 'hidden' }}>
                <MenuPanel />
              </div>
            </Dropdown>
          </DemoCard>

          <DemoCard label="trigger = avatar (aucun style imposé)">
            <Dropdown
              background={panelBg}
              trigger={
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${C.purple}, ${C.pink})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 14,
                  color: '#fff',
                  cursor: 'pointer',
                }}>
                  PX
                </div>
              }
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, overflow: 'hidden' }}>
                <MenuPanel />
              </div>
            </Dropdown>
          </DemoCard>

        </Row>

        {/* ── DROPDOWN CLOSE ON OUTSIDE ────────────────────── */}
        <SectionTitle file="DropDown.tsx">closeOnOutsideClick</SectionTitle>
        <Sub>closeOnOutsideClick=true (défaut) ferme au clic en dehors · false laisse le panel ouvert</Sub>

        <Row>
          <DemoCard label="closeOnOutsideClick=true (défaut)">
            <Dropdown
              background={panelBg}
              closeOnOutsideClick
              trigger={<Button variant="outline">Clic dehors → ferme</Button>}
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, padding: 16 }}>
                <p style={{ margin: 0, fontSize: 13, color: C.tx }}>Clique en dehors pour fermer.</p>
              </div>
            </Dropdown>
          </DemoCard>

          <DemoCard label="closeOnOutsideClick=false">
            <Dropdown
              background={panelBg}
              closeOnOutsideClick={false}
              trigger={<Button variant="outline">Clic dehors → reste ouvert</Button>}
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, padding: 16 }}>
                <p style={{ margin: 0, fontSize: 13, color: C.tx }}>Le panel reste ouvert hors clic.</p>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: C.txm }}>Utile quand le contenu a son propre bouton de fermeture.</p>
              </div>
            </Dropdown>
          </DemoCard>
        </Row>

        {/* ── DROPDOWN CONTROLLED ──────────────────────────── */}
        <SectionTitle file="DropDown.tsx">Mode contrôlé</SectionTitle>
        <Sub>open + onOpenChange — l&apos;état est piloté depuis le parent</Sub>

        <DemoCard label="open={ddControlled} onOpenChange={setDdControlled}">
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button variant="ghost" size="sm" onClick={() => setDdControlled(true)}>Ouvrir</Button>
            <Button variant="ghost" size="sm" onClick={() => setDdControlled(false)}>Fermer</Button>
            <span style={{ fontSize: 12, color: C.txm, fontFamily: 'ui-monospace, monospace' }}>
              isOpen: <strong style={{ color: ddControlled ? C.teal : C.txm }}>{String(ddControlled)}</strong>
            </span>
          </div>
          <Dropdown
            background={panelBg}
            open={ddControlled}
            onOpenChange={setDdControlled}
            trigger={<Button variant="primary">Dropdown contrôlé</Button>}
          >
            <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, padding: 16 }}>
              <p style={{ margin: 0, fontSize: 13, color: C.tx }}>Panel piloté depuis le parent.</p>
              <Button
                variant="danger"
                size="sm"
                style={{ marginTop: 10 }}
                onClick={() => setDdControlled(false)}
              >
                Fermer depuis l&apos;intérieur
              </Button>
            </div>
          </Dropdown>
        </DemoCard>

        {/* ── DROPDOWN DURATION ────────────────────────────── */}
        <SectionTitle file="DropDown.tsx">Durée d&apos;animation</SectionTitle>
        <Sub>duration en ms — compare la vitesse d&apos;ouverture/fermeture</Sub>

        <Row>
          {([80, 200, 500, 1000] as const).map((ms) => (
            <DemoCard key={ms} label={`duration=${ms}`}>
              <Dropdown
                background={panelBg}
                duration={ms}
                trigger={<Button variant="outline" size="sm">{ms}ms</Button>}
              >
                <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, padding: 14, minWidth: 120 }}>
                  <p style={{ margin: 0, fontSize: 13, color: C.tx }}>{ms}ms</p>
                </div>
              </Dropdown>
            </DemoCard>
          ))}
        </Row>

        {/* ── DROPDOWN CAS RÉELS ───────────────────────────── */}
        <SectionTitle file="DropDown.tsx">Cas réels</SectionTitle>
        <Sub>Menu de navigation · sélecteur de langue · menu contextuel</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>

          <DemoCard label="Menu navigation">
            <div style={{ display: 'flex', gap: 4 }}>
              {['Stream', 'Clips', 'Stats'].map((item) => (
                <Dropdown
                  key={item}
                  background={panelBg}
                  trigger={({ isOpen }) => (
                    <button style={{
                      padding: '6px 12px',
                      border: 'none',
                      background: isOpen ? toCSS(theme.surfaceAlt) : 'transparent',
                      color: C.tx,
                      borderRadius: 6,
                      cursor: 'pointer',
                      fontSize: 13,
                    }}>
                      {item}
                    </button>
                  )}
                >
                  <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, overflow: 'hidden', minWidth: 140 }}>
                    {[`${item} live`, `${item} récents`, `Tous les ${item.toLowerCase()}`].map(sub => (
                      <button key={sub} style={{ display: 'block', width: '100%', padding: '8px 14px', border: 'none', background: 'transparent', color: C.tx, textAlign: 'left', cursor: 'pointer', fontSize: 13 }}>
                        {sub}
                      </button>
                    ))}
                  </div>
                </Dropdown>
              ))}
            </div>
          </DemoCard>

          <DemoCard label="Sélecteur de langue">
            <Dropdown
              background={panelBg}
              trigger={({ isOpen }) => (
                <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', border: `1px solid ${C.brd}`, borderRadius: 8, background: 'transparent', color: C.tx, cursor: 'pointer', fontSize: 13 }}>
                  🇫🇷 Français
                  <span style={{ fontSize: 10, opacity: 0.6, transform: isOpen ? 'rotate(180deg)' : 'none', transition: '200ms' }}>▼</span>
                </button>
              )}
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, overflow: 'hidden', minWidth: 150 }}>
                {[['🇫🇷', 'Français'], ['🇬🇧', 'English'], ['🇩🇪', 'Deutsch'], ['🇯🇵', '日本語']].map(([flag, name]) => (
                  <button key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '8px 14px', border: 'none', background: 'transparent', color: C.tx, cursor: 'pointer', fontSize: 13 }}>
                    {flag} {name}
                  </button>
                ))}
              </div>
            </Dropdown>
          </DemoCard>

          <DemoCard label="Menu contextuel (direction=right)">
            <Dropdown
              direction="right"
              background={panelBg}
              trigger={<Button variant="icon" icon="MoveVertical" size="sm" />}
            >
              <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, overflow: 'hidden', minWidth: 150, marginLeft: 6 }}>
                {[{ icon: '✏️', label: 'Modifier' }, { icon: '📋', label: 'Dupliquer' }, { icon: '🗑️', label: 'Supprimer', danger: true }].map(({ icon, label, danger }) => (
                  <button key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '8px 14px', border: 'none', background: 'transparent', color: danger ? '#FF4D5A' : C.tx, cursor: 'pointer', fontSize: 13 }}>
                    {icon} {label}
                  </button>
                ))}
              </div>
            </Dropdown>
          </DemoCard>

        </div>

        {/* ── DISCLOSURE BASIQUE ───────────────────────────── */}
        <SectionTitle file="Disclosure.tsx">Basique — label + contenu</SectionTitle>
        <Sub>Dropdown avec trigger figé : label + flèche qui pivote. Clic pour révéler/masquer.</Sub>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 560 }}>
          {[
            { label: 'Pourquoi utiliser CatBut ?', content: 'CatBut est une bibliothèque de composants React pensée pour les interfaces de streaming. Chaque composant suit le thème actif et supporte le mode contrôlé.' },
            { label: 'Comment personnaliser le thème ?', content: 'Passe un objet Theme à ThemeProvider. Chaque couleur est un type Color (SolidColor ou GradientColor) qui s\'applique partout.' },
            { label: 'Peut-on utiliser Disclosure sans Dropdown ?', content: 'Non — Disclosure est un wrapper de Dropdown avec un trigger prédéfini. Pour un trigger totalement custom, utilise Dropdown directement.' },
          ].map(({ label, content }) => (
            <div
              key={label}
              style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: '14px 18px' }}
            >
              <Disclosure label={<span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>}>
                <p style={{ margin: '10px 0 2px', fontSize: 13, color: C.txm, lineHeight: 1.6 }}>{content}</p>
              </Disclosure>
            </div>
          ))}
        </div>

        {/* ── DISCLOSURE DIRECTION ─────────────────────────── */}
        <SectionTitle file="Disclosure.tsx">Direction</SectionTitle>
        <Sub>direction=&quot;down&quot; (défaut) | &quot;up&quot; — le panel s&apos;ouvre vers le bas ou vers le haut</Sub>

        <Row>
          <DemoCard label="direction=&quot;down&quot; (défaut)">
            <Disclosure label="Section ouverte vers le bas" direction="down">
              <p style={{ margin: '10px 0 2px', fontSize: 13, color: C.txm }}>Le contenu apparaît sous le label.</p>
            </Disclosure>
          </DemoCard>

          <DemoCard label="direction=&quot;up&quot;">
            <p style={{ margin: 0, fontSize: 12, color: C.txm }}>Espace avant pour visualiser l&apos;ouverture vers le haut</p>
            <div style={{ height: 40 }} />
            <Disclosure label="Section ouverte vers le haut" direction="up">
              <p style={{ margin: '2px 0 10px', fontSize: 13, color: C.txm }}>Le contenu apparaît au-dessus du label.</p>
            </Disclosure>
          </DemoCard>
        </Row>

        {/* ── DISCLOSURE CONTROLLED ────────────────────────── */}
        <SectionTitle file="Disclosure.tsx">Mode contrôlé</SectionTitle>
        <Sub>open + onOpenChange — piloter l&apos;état depuis le parent</Sub>

        <DemoCard label="open={discControlled} onOpenChange={setDiscControlled}">
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button variant="ghost" size="sm" onClick={() => setDiscControlled(true)}>Ouvrir</Button>
            <Button variant="ghost" size="sm" onClick={() => setDiscControlled(false)}>Fermer</Button>
            <span style={{ fontSize: 12, color: C.txm, fontFamily: 'ui-monospace, monospace' }}>
              isOpen: <strong style={{ color: discControlled ? C.teal : C.txm }}>{String(discControlled)}</strong>
            </span>
          </div>
          <div style={{ border: `1px solid ${C.brd}`, borderRadius: 8, padding: '12px 16px' }}>
            <Disclosure
              label={<span style={{ fontSize: 14 }}>Disclosure contrôlée</span>}
              open={discControlled}
              onOpenChange={setDiscControlled}
            >
              <p style={{ margin: '10px 0 2px', fontSize: 13, color: C.txm }}>
                Cliquer le label OU les boutons extérieurs change l&apos;état.
              </p>
            </Disclosure>
          </div>
        </DemoCard>

        {/* ── DISCLOSURE ACCORDÉON ─────────────────────────── */}
        <SectionTitle file="Disclosure.tsx">Accordéon (un seul ouvert à la fois)</SectionTitle>
        <Sub>Plusieurs Disclosure contrôlées partagent un état parent — pattern accordéon classique</Sub>

        <div style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {[
            { id: 0, label: 'Configuration du stream', content: 'Résolution, bitrate, codec — configurez votre encodeur pour correspondre aux specs CatBut.' },
            { id: 1, label: 'Gestion des commandes', content: 'Créez des commandes chat personnalisées avec cooldown, permissions, et réponses dynamiques.' },
            { id: 2, label: 'Alertes & événements', content: 'Configurez les alertes pour les follows, subs, donations et raids avec des animations custom.' },
            { id: 3, label: 'Intégrations tierces', content: 'Connectez Twitch, YouTube, Streamlabs et OBS via les webhooks et tokens OAuth.' },
          ].map(({ id, label, content }) => (
            <div
              key={id}
              style={{
                background: C.bg2,
                border: `1px solid ${C.brd}`,
                borderRadius: id === 0 ? '10px 10px 0 0' : id === 3 ? '0 0 10px 10px' : 0,
                borderBottom: id < 3 ? 'none' : `1px solid ${C.brd}`,
                padding: '14px 18px',
              }}
            >
              <Disclosure
                label={<span style={{ fontSize: 14, fontWeight: accordionOpen === id ? 600 : 400 }}>{label}</span>}
                open={accordionOpen === id}
                onOpenChange={(open) => setAccordionOpen(open ? id : null)}
              >
                <p style={{ margin: '10px 0 2px', fontSize: 13, color: C.txm, lineHeight: 1.6 }}>{content}</p>
              </Disclosure>
            </div>
          ))}
        </div>

        {/* ── CAS RÉELS DISCLOSURE ─────────────────────────── */}
        <SectionTitle file="Disclosure.tsx">Cas réels</SectionTitle>
        <Sub>Paramètres avancés · section de filtres · liste de détails</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>

          <DemoCard label="Paramètres avancés">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Disclosure label={<span style={{ fontSize: 13, color: C.txm }}>Paramètres avancés</span>}>
                <div style={{ paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['Délai de reconnexion', 'Buffer size', 'Mode debug'].map(p => (
                    <div key={p} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                      <span style={{ color: C.txm }}>{p}</span>
                      <span style={{ color: C.tx, fontFamily: 'ui-monospace, monospace' }}>auto</span>
                    </div>
                  ))}
                </div>
              </Disclosure>
            </div>
          </DemoCard>

          <DemoCard label="Filtres">
            <Disclosure label={<span style={{ fontSize: 13 }}>Filtres <span style={{ color: C.purple, fontFamily: 'ui-monospace, monospace' }}>3 actifs</span></span>}>
              <div style={{ paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {['En direct', 'FR uniquement', '> 100 viewers'].map(f => (
                  <label key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked style={{ accentColor: C.purple }} />
                    <span style={{ color: C.tx }}>{f}</span>
                  </label>
                ))}
              </div>
            </Disclosure>
          </DemoCard>

          <DemoCard label="Détails d'un clip (label riche)">
            <Disclosure
              label={
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.teal, flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: C.tx }}>Speedrun finale</p>
                    <p style={{ margin: '2px 0 0', fontSize: 11, color: C.txm }}>il y a 2h · 1.2k vues</p>
                  </div>
                </div>
              }
            >
              <div style={{ paddingTop: 10 }}>
                <div style={{ width: '100%', height: 80, background: `linear-gradient(135deg, ${C.purple}22, ${C.pink}22)`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 12, color: C.txm }}>Miniature</span>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <Button variant="primary" size="sm" icon="Play">Lire</Button>
                  <Button variant="ghost" size="sm" icon="Share2">Partager</Button>
                </div>
              </div>
            </Disclosure>
          </DemoCard>

        </div>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Dropdown.tsx · Disclosure.tsx · direction · trigger · closeOnOutsideClick · controlled · duration · accordion
          </p>
        </div>

      </div>
    </div>
  )
}
