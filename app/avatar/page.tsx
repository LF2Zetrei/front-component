'use client'
import { Avatar, AvatarSize } from "@/components/Images/Avatar"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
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
    <p style={{ fontSize: 12, color: C.txm, marginBottom: 16, marginTop: 20, fontFamily: "ui-monospace, monospace" }}>
      {children}
    </p>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 12, padding: 20 }}>
      {children}
    </div>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
      {children}
    </div>
  )
}

function Demo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      {children}
      <span style={{ fontSize: 11, color: C.txm, fontFamily: 'ui-monospace, monospace' }}>{label}</span>
    </div>
  )
}

const SIZES: AvatarSize[] = ['sm', 'md', 'lg']

export default function AvatarTestPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Avatar</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/Images/Avatar.tsx</p>

      <SectionTitle file="size">Sizes</SectionTitle>
      <Sub>sm (28px) / md (36px) / lg (46px) — fallback text from primaryGradient</Sub>
      <Card>
        <Row>
          {SIZES.map((size) => (
            <Demo key={size} label={`size="${size}"`}>
              <Avatar size={size} fallback="PS" />
            </Demo>
          ))}
        </Row>
      </Card>

      <SectionTitle file="fallback">Fallback text</SectionTitle>
      <Sub>Shows up to 2 chars of `fallback` — gradient background from theme</Sub>
      <Card>
        <Row>
          <Demo label='"PS"'><Avatar size="lg" fallback="PS" /></Demo>
          <Demo label='"ZS"'><Avatar size="lg" fallback="ZS" /></Demo>
          <Demo label='"AB"'><Avatar size="lg" fallback="AB" /></Demo>
          <Demo label='no fallback'><Avatar size="lg" /></Demo>
        </Row>
      </Card>

      <SectionTitle file="src">With image src</SectionTitle>
      <Sub>Image covers the full circle — fallback shown if src fails to load</Sub>
      <Card>
        <Row>
          <Demo label="valid src (sm)">
            <Avatar size="sm" src="https://i.pravatar.cc/150?u=catbut1" fallback="CA" />
          </Demo>
          <Demo label="valid src (md)">
            <Avatar size="md" src="https://i.pravatar.cc/150?u=catbut2" fallback="CA" />
          </Demo>
          <Demo label="valid src (lg)">
            <Avatar size="lg" src="https://i.pravatar.cc/150?u=catbut3" fallback="CA" />
          </Demo>
          <Demo label="broken src → fallback">
            <Avatar size="lg" src="https://broken-url.test/404.png" fallback="ER" />
          </Demo>
        </Row>
      </Card>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Inside a user row — avatar + name + role</Sub>
      <Card>
        {[
          { fallback: "ZS", name: "ZeldaStreamer", role: "Admin" },
          { fallback: "PN", name: "PurpleNova",    role: "Mod"   },
          { fallback: "GR", name: "GhostRunner",   role: "Viewer"},
        ].map((u) => (
          <div key={u.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: `1px solid ${C.brd}` }}>
            <Avatar size="md" fallback={u.fallback} />
            <div>
              <div style={{ fontSize: 13, color: C.tx, fontWeight: 500 }}>{u.name}</div>
              <div style={{ fontSize: 11, color: C.txm }}>{u.role}</div>
            </div>
          </div>
        ))}
      </Card>
      </div>
    </main>
  )
}
