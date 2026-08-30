'use client'
import { useState } from 'react'
import { useTheme } from "@/context/ThemeContext"
import { Button } from "@/components/buttons/Button"
import { Modal } from "@/components/animations/Modal"
import { Badge, BadgeVariant, BadgeAppearance } from "@/components/badges/Badges"
import { Tabs, TabItem } from "@/components/Tabs/Tabs"
import { Select, SelectOption } from "@/components/inputs/Select"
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
    <p style={{ fontSize: 12, color: C.txm, marginBottom: 16, marginTop: 20, fontFamily: "ui-monospace, monospace" }}>
      {children}
    </p>
  )
}

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: C.bg2,
      border: `1px solid ${C.brd}`,
      borderRadius: 12,
      padding: 20,
      ...style,
    }}>
      {children}
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", margin: "0 0 10px" }}>
      {children}
    </p>
  )
}

function Row({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', ...style }}>
      {children}
    </div>
  )
}

// ── Toggle rows ───────────────────────────────────────────────────────────────
function ToggleRow({ label, checked, onChange, size, disabled }: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
  size?: 'sm' | 'md'
  disabled?: boolean
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, padding: '10px 0', borderBottom: `1px solid ${C.brd}` }}>
      <span style={{ fontSize: 13, color: disabled ? C.txm : C.tx }}>{label}</span>
      <Toggle checked={checked} onChange={onChange} size={size} disabled={disabled} aria-label={label} />
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const BADGE_VARIANTS: BadgeVariant[] = ['default', 'primary', 'success', 'warning', 'danger', 'info']
const BADGE_APPEARANCES: BadgeAppearance[] = ['neon', 'ticket', 'accent']

const COUNTRY_OPTIONS: SelectOption[] = [
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Allemagne' },
  { value: 'us', label: 'États-Unis' },
  { value: 'jp', label: 'Japon' },
  { value: 'br', label: 'Brésil' },
  { value: 'xx', label: 'Option désactivée', disabled: true },
]

const ROLE_OPTIONS: SelectOption[] = [
  { value: 'admin', label: 'Administrateur' },
  { value: 'mod', label: 'Modérateur' },
  { value: 'user', label: 'Utilisateur' },
  { value: 'guest', label: 'Invité' },
]

const FRAMEWORK_OPTIONS: SelectOption[] = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'svelte', label: 'SvelteKit' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
]

// ── Page ──────────────────────────────────────────────────────────────────────
export default function UITestPage() {
  const { themeName, setThemeName } = useTheme()

  // Toggle states
  const [notifs, setNotifs] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [autoSave, setAutoSave] = useState(true)
  const [analytics, setAnalytics] = useState(false)

  // Select states
  const [country, setCountry] = useState<string | null>(null)
  const [role, setRole] = useState<string | null>('user')
  const [framework, setFramework] = useState<string | null>(null)
  const [controlledTab, setControlledTab] = useState('overview')

  // Modal states
  const [modalSm, setModalSm] = useState(false)
  const [modalMd, setModalMd] = useState(false)
  const [modalLg, setModalLg] = useState(false)
  const [modalFull, setModalFull] = useState(false)
  const [modalNoFooter, setModalNoFooter] = useState(false)
  const [modalCritical, setModalCritical] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  // Tabs — contenu des onglets
  const basicTabs: TabItem[] = [
    {
      value: 'overview',
      label: 'Vue d\'ensemble',
      content: (
        <div style={{ color: C.txm, fontSize: 13, lineHeight: 1.6 }}>
          <p style={{ marginTop: 0 }}>Contenu de l&apos;onglet <strong style={{ color: C.tx }}>Vue d&apos;ensemble</strong>.</p>
          <p>Les onglets permettent d&apos;organiser du contenu connexe en sections distinctes accessibles au clic.</p>
        </div>
      ),
    },
    {
      value: 'stats',
      label: 'Statistiques',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[['Vues', '12 480'], ['Clics', '3 210'], ['Conv.', '8.4 %']].map(([k, v]) => (
            <div key={k} style={{ background: C.bg3, borderRadius: 8, padding: '12px 16px', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: 20, fontWeight: 600, color: C.purple }}>{v}</p>
              <p style={{ margin: '4px 0 0', fontSize: 11, color: C.txm }}>{k}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      value: 'settings',
      label: 'Paramètres',
      content: (
        <div style={{ color: C.txm, fontSize: 13 }}>
          Aucun paramètre pour cette démo.
        </div>
      ),
    },
    {
      value: 'disabled',
      label: 'Désactivé',
      content: null,
      disabled: true,
    },
  ]

  const controlledTabs: TabItem[] = [
    { value: 'overview', label: 'Résumé', content: <p style={{ color: C.txm, fontSize: 13, marginTop: 0 }}>Onglet Résumé (contrôlé).</p> },
    { value: 'details', label: 'Détails', content: <p style={{ color: C.txm, fontSize: 13, marginTop: 0 }}>Onglet Détails (contrôlé).</p> },
    { value: 'logs', label: 'Logs', content: <p style={{ color: C.txm, fontSize: 13, marginTop: 0 }}>Onglet Logs (contrôlé).</p> },
  ]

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
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — UI</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          Toggle · Badge · Tabs · Select · Modal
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

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 32px 120px" }}>

        {/* ── TOGGLE ─────────────────────────────────────────────────────── */}
        <SectionTitle file="Toggle.tsx">Toggle — interrupteur booléen</SectionTitle>

        <Sub>Taille md (défaut) vs sm — côte à côte</Sub>
        <Row>
          <Card style={{ minWidth: 200 }}>
            <Label>size=&quot;md&quot; (défaut)</Label>
            <Row>
              <Toggle checked={false} onChange={() => {}} aria-label="off" />
              <Toggle checked={true} onChange={() => {}} aria-label="on" />
            </Row>
          </Card>
          <Card style={{ minWidth: 200 }}>
            <Label>size=&quot;sm&quot;</Label>
            <Row>
              <Toggle checked={false} onChange={() => {}} size="sm" aria-label="off sm" />
              <Toggle checked={true} onChange={() => {}} size="sm" aria-label="on sm" />
            </Row>
          </Card>
          <Card style={{ minWidth: 200 }}>
            <Label>disabled</Label>
            <Row>
              <Toggle checked={false} onChange={() => {}} disabled aria-label="off disabled" />
              <Toggle checked={true} onChange={() => {}} disabled aria-label="on disabled" />
            </Row>
          </Card>
        </Row>

        <Sub>Usage réel — paramètres utilisateur (état interactif)</Sub>
        <Card style={{ maxWidth: 400 }}>
          <ToggleRow label="Notifications push" checked={notifs} onChange={setNotifs} />
          <ToggleRow label="Mode sombre" checked={darkMode} onChange={setDarkMode} />
          <ToggleRow label="Sauvegarde automatique" checked={autoSave} onChange={setAutoSave} size="sm" />
          <ToggleRow label="Analytiques (désactivé)" checked={analytics} onChange={setAnalytics} disabled />
          <p style={{ fontSize: 11, color: C.txm, margin: '12px 0 0', fontFamily: 'ui-monospace, monospace' }}>
            notifs={String(notifs)} · darkMode={String(darkMode)} · autoSave={String(autoSave)}
          </p>
        </Card>

        {/* ── BADGE ──────────────────────────────────────────────────────── */}
        <SectionTitle file="Badges.tsx">Badge — étiquettes de statut</SectionTitle>

        {BADGE_APPEARANCES.map((appearance) => (
          <div key={appearance}>
            <Sub>appearance=&quot;{appearance}&quot; — toutes les variantes, tailles sm &amp; md</Sub>
            <Card>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(['sm', 'md'] as const).map((size) => (
                  <Row key={size}>
                    <span style={{ fontSize: 11, color: C.txm, fontFamily: 'ui-monospace, monospace', width: 28 }}>{size}</span>
                    {BADGE_VARIANTS.map((variant) => (
                      <Badge key={variant} variant={variant} appearance={appearance} size={size}>
                        {variant}
                      </Badge>
                    ))}
                  </Row>
                ))}
              </div>
            </Card>
          </div>
        ))}

        <Sub>dot=true — point de statut (neon pulse, ticket &amp; accent discrets)</Sub>
        <Card>
          <Row>
            {(['neon', 'ticket', 'accent'] as BadgeAppearance[]).map((a) => (
              <Row key={a} style={{ gap: 8 }}>
                <Badge appearance={a} variant="success" dot>en ligne</Badge>
                <Badge appearance={a} variant="danger" dot>erreur</Badge>
                <Badge appearance={a} variant="warning" dot>alerte</Badge>
              </Row>
            ))}
          </Row>
        </Card>

        <Sub>Cas d&apos;usage — tags mélangés dans une vraie interface</Sub>
        <Card>
          <Row style={{ gap: 8, flexWrap: 'wrap' }}>
            <Badge variant="success" appearance="neon" dot>live</Badge>
            <Badge variant="primary" appearance="ticket">mod</Badge>
            <Badge variant="warning" appearance="accent">beta</Badge>
            <Badge variant="danger" appearance="neon" size="sm">ban</Badge>
            <Badge variant="info" appearance="ticket" size="sm">vip</Badge>
            <Badge variant="default" appearance="accent">lurk</Badge>
          </Row>
        </Card>

        {/* ── TABS ───────────────────────────────────────────────────────── */}
        <SectionTitle file="Tabs.tsx">Tabs — navigation par onglets</SectionTitle>

        <Sub>Tabs non-contrôlé — defaultValue automatique (premier onglet)</Sub>
        <Card>
          <Tabs items={basicTabs} />
        </Card>

        <Sub>Tabs contrôlé — value + onChange piloté depuis le parent</Sub>
        <Card>
          <Tabs
            items={controlledTabs}
            value={controlledTab}
            onChange={setControlledTab}
          />
          <p style={{ fontSize: 11, color: C.txm, margin: '12px 0 0', fontFamily: 'ui-monospace, monospace' }}>
            onglet actif : &quot;{controlledTab}&quot;
          </p>
          <Row style={{ marginTop: 10, gap: 8 }}>
            {controlledTabs.map((t) => (
              <Button key={t.value} size="sm" variant={controlledTab === t.value ? 'primary' : 'outline'} onClick={() => setControlledTab(t.value)}>
                → {t.label}
              </Button>
            ))}
          </Row>
        </Card>

        {/* ── SELECT ─────────────────────────────────────────────────────── */}
        <SectionTitle file="Select.tsx">Select — liste déroulante</SectionTitle>

        <Sub>Select de base — placeholder, option désactivée, valeur sélectionnée</Sub>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>

          <Card>
            <Label>Sans valeur initiale (placeholder)</Label>
            <Select
              options={COUNTRY_OPTIONS}
              value={country}
              onChange={setCountry}
              placeholder="Choisir un pays..."
            />
            {country && (
              <p style={{ fontSize: 11, color: C.purple, margin: '8px 0 0', fontFamily: 'ui-monospace, monospace' }}>
                value=&quot;{country}&quot;
              </p>
            )}
          </Card>

          <Card>
            <Label>Avec valeur initiale — value=&quot;user&quot;</Label>
            <Select
              options={ROLE_OPTIONS}
              value={role}
              onChange={setRole}
            />
            <p style={{ fontSize: 11, color: C.txm, margin: '8px 0 0', fontFamily: 'ui-monospace, monospace' }}>
              value=&quot;{role ?? 'null'}&quot;
            </p>
          </Card>

          <Card>
            <Label>disabled=true</Label>
            <Select
              options={FRAMEWORK_OPTIONS}
              value="next"
              onChange={() => {}}
              disabled
            />
          </Card>

        </div>

        <Sub>Select dans un formulaire réel</Sub>
        <Card style={{ maxWidth: 480 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, color: C.txm, margin: '0 0 6px', fontWeight: 500 }}>Pays</p>
              <Select
                options={COUNTRY_OPTIONS}
                value={country}
                onChange={setCountry}
                placeholder="Sélectionner un pays..."
              />
            </div>
            <div>
              <p style={{ fontSize: 12, color: C.txm, margin: '0 0 6px', fontWeight: 500 }}>Rôle</p>
              <Select
                options={ROLE_OPTIONS}
                value={role}
                onChange={setRole}
              />
            </div>
            <div>
              <p style={{ fontSize: 12, color: C.txm, margin: '0 0 6px', fontWeight: 500 }}>Framework</p>
              <Select
                options={FRAMEWORK_OPTIONS}
                value={framework}
                onChange={setFramework}
                placeholder="Choisir..."
              />
            </div>
            <Button variant="primary" size="sm" style={{ alignSelf: 'flex-start' }} onClick={() => {}}>
              Enregistrer
            </Button>
          </div>
        </Card>

        {/* ── TOOLTIP ────────────────────────────────────────────────────── */}
        <SectionTitle file="ToolTips.tsx">Tooltip — infobulle au survol</SectionTitle>

        <Sub>Positions : top / bottom / left / right (défaut : top)</Sub>
        <Card>
          <Row style={{ justifyContent: 'center', gap: 32, padding: '24px 0' }}>
            {(['top', 'bottom', 'left', 'right'] as const).map((pos) => (
              <Tooltip key={pos} content={`position="${pos}"`} position={pos}>
                <Button variant="outline" size="sm">position=&quot;{pos}&quot;</Button>
              </Tooltip>
            ))}
          </Row>
        </Card>

        <Sub>Contenu riche + delay personnalisé</Sub>
        <Card>
          <Row style={{ gap: 24 }}>
            <Tooltip content="Sauvegarde automatique activée" position="top">
              <Button variant="ghost" size="sm" icon="Save">Sauvegarder</Button>
            </Tooltip>
            <Tooltip content="Suppression irréversible" position="top">
              <Button variant="ghost" size="sm" icon="Trash2">Supprimer</Button>
            </Tooltip>
            <Tooltip
              content={
                <span>
                  Délai <strong>600ms</strong> avant apparition
                </span>
              }
              delay={600}
              position="bottom"
            >
              <Button variant="outline" size="sm">delay=600ms</Button>
            </Tooltip>
            <Tooltip content="delay=0 — immédiat" delay={0} position="top">
              <Button variant="outline" size="sm">delay=0</Button>
            </Tooltip>
          </Row>
        </Card>

        <Sub>Usage inline — texte avec tooltip sur un mot</Sub>
        <Card>
          <p style={{ color: C.txm, fontSize: 14, lineHeight: 1.8, margin: 0 }}>
            Le composant <Tooltip content="Déclenché au survol ou focus clavier (onMouseEnter / onFocus)" position="top">
              <span style={{ color: C.purple, cursor: 'help', borderBottom: `1px dashed ${C.purple}` }}>Tooltip</span>
            </Tooltip> est indépendant de{' '}
            <Tooltip content="Déclenché au clic — menus, panneaux persistants" position="top">
              <span style={{ color: C.purple, cursor: 'help', borderBottom: `1px dashed ${C.purple}` }}>Dropdown</span>
            </Tooltip>{' '}
            car le survol et le clic ont des sémantiques différentes.
          </p>
        </Card>

        {/* ── MODAL ──────────────────────────────────────────────────────── */}
        <SectionTitle file="Modal.tsx">Modal — boîte de dialogue</SectionTitle>

        <Sub>Tailles : sm / md / lg / full</Sub>
        <Row>
          {(['sm', 'md', 'lg', 'full'] as const).map((s) => (
            <Button
              key={s}
              variant="outline"
              size="sm"
              onClick={() => {
                if (s === 'sm') setModalSm(true)
                else if (s === 'md') setModalMd(true)
                else if (s === 'lg') setModalLg(true)
                else setModalFull(true)
              }}
            >
              size=&quot;{s}&quot;
            </Button>
          ))}
        </Row>

        <Sub>Variantes — sans footer / avec footer / closeOnOverlayClick=false</Sub>
        <Row>
          <Button variant="outline" size="sm" onClick={() => setModalNoFooter(true)}>
            Sans footer
          </Button>
          <Button variant="primary" size="sm" onClick={() => setModalMd(true)}>
            Avec footer (md)
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setModalCritical(true)}>
            closeOnOverlayClick=false
          </Button>
        </Row>

        <Sub>Cas d&apos;usage réel — confirmation de suppression</Sub>
        <Button variant="outline" size="sm" icon="Trash2" onClick={() => setConfirmDelete(true)}>
          Supprimer le compte
        </Button>

        {/* ── Modals ───────────────────────────────────────────────────── */}
        <Modal open={modalSm} onClose={() => setModalSm(false)} size="sm" title="Modal sm">
          <p style={{ color: C.txm, fontSize: 13, margin: 0 }}>Contenu d&apos;un modal petit (360px). Idéal pour les confirmations rapides.</p>
        </Modal>

        <Modal
          open={modalMd}
          onClose={() => setModalMd(false)}
          size="md"
          title="Modal md — avec footer"
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setModalMd(false)}>Annuler</Button>
              <Button variant="primary" size="sm" onClick={() => setModalMd(false)}>Confirmer</Button>
            </>
          }
        >
          <p style={{ color: C.txm, fontSize: 13, margin: '0 0 12px' }}>
            Modal de taille medium (480px) avec un footer contenant deux actions.
          </p>
          <p style={{ color: C.txm, fontSize: 13, margin: 0 }}>
            Le footer est aligné à droite et séparé du contenu par un trait. Appuyez sur <kbd style={{ background: C.bg3, padding: '1px 5px', borderRadius: 4, fontSize: 12 }}>Échap</kbd> pour fermer.
          </p>
        </Modal>

        <Modal open={modalLg} onClose={() => setModalLg(false)} size="lg" title="Modal lg (680px)">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} style={{ background: C.bg3, borderRadius: 8, padding: 16, fontSize: 13, color: C.txm }}>
                Bloc de contenu {i + 1}
              </div>
            ))}
          </div>
        </Modal>

        <Modal open={modalFull} onClose={() => setModalFull(false)} size="full" title="Modal full (92vw)">
          <div style={{ color: C.txm, fontSize: 13 }}>
            <p style={{ marginTop: 0 }}>Un modal pleine largeur (92vw) pour les éditeurs ou tableaux complexes.</p>
            <div style={{ height: 200, background: C.bg3, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.txm }}>
              Zone de contenu large
            </div>
          </div>
        </Modal>

        <Modal open={modalNoFooter} onClose={() => setModalNoFooter(false)} title="Sans footer">
          <p style={{ color: C.txm, fontSize: 13, margin: 0 }}>Ce modal n&apos;a pas de zone footer. Seul le bouton ✕ et l&apos;overlay permettent de fermer.</p>
        </Modal>

        <Modal
          open={modalCritical}
          onClose={() => setModalCritical(false)}
          title="closeOnOverlayClick=false"
          closeOnOverlayClick={false}
          footer={
            <Button variant="primary" size="sm" onClick={() => setModalCritical(false)}>Fermer</Button>
          }
        >
          <p style={{ color: C.txm, fontSize: 13, margin: 0 }}>
            Cliquer en dehors ne ferme <strong style={{ color: C.tx }}>pas</strong> ce modal. Utile pour les actions critiques où un clic accidentel ne doit pas annuler l&apos;intention.
          </p>
        </Modal>

        <Modal
          open={confirmDelete}
          onClose={() => setConfirmDelete(false)}
          size="sm"
          title="Supprimer le compte ?"
          closeOnOverlayClick={false}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>Annuler</Button>
              <Button variant="outline" size="sm" icon="Trash2" onClick={() => setConfirmDelete(false)}
                style={{ borderColor: '#e74c3c', color: '#e74c3c' }}>
                Supprimer
              </Button>
            </>
          }
        >
          <p style={{ color: C.txm, fontSize: 13, margin: 0 }}>
            Cette action est <strong style={{ color: '#e74c3c' }}>irréversible</strong>. Toutes vos données seront supprimées définitivement. Êtes-vous sûr ?
          </p>
        </Modal>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · UI · Toggle · Badge · Tabs · Select · Modal
          </p>
        </div>

      </div>
    </div>
  )
}
