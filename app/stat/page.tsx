'use client'
import { Stat } from "@/components/cards/Stat"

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

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 12, padding: 20, ...style }}>
      {children}
    </div>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
      {children}
    </div>
  )
}

export default function StatTestPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Stat</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/cards/Stat.tsx</p>

      <SectionTitle file="value-types">Value types</SectionTitle>
      <Sub>number → CountUp animation / string → displayed as-is</Sub>
      <Card>
        <Row>
          <Stat label="Total commands (animated)" value={1204} />
          <Stat label="Pre-formatted string" value="12.4k" />
          <Stat label="Zero" value={0} />
          <Stat label="Large number" value={99999} />
        </Row>
      </Card>

      <SectionTitle file="icon">With icon</SectionTitle>
      <Sub>icon prop accepts any ReactNode — typically a Lucide icon</Sub>
      <Card>
        <Row>
          <Stat label="Active users" value={348} icon={<span style={{ fontSize: 18 }}>👥</span>} />
          <Stat label="Messages today" value={2891} icon={<span style={{ fontSize: 18 }}>💬</span>} />
          <Stat label="Commands used" value={512} icon={<span style={{ fontSize: 18 }}>⚡</span>} />
          <Stat label="Uptime" value="99.9%" icon={<span style={{ fontSize: 18 }}>🔥</span>} />
        </Row>
      </Card>

      <SectionTitle file="duration">Animation duration</SectionTitle>
      <Sub>duration prop controls CountUp speed (ms) — only affects number values</Sub>
      <Card>
        <Row>
          <Stat label="duration=500ms" value={1000} duration={500} />
          <Stat label="duration=1000ms (default)" value={1000} duration={1000} />
          <Stat label="duration=3000ms" value={1000} duration={3000} />
        </Row>
      </Card>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Dashboard overview row — stream statistics</Sub>
      <Card style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        <Stat label="Live viewers" value={1247} icon={<span>📺</span>} />
        <Stat label="New followers" value={83} icon={<span>❤️</span>} />
        <Stat label="Bits cheered" value={4500} icon={<span>💎</span>} />
        <Stat label="Stream duration" value="3h 42m" icon={<span>⏱️</span>} />
      </Card>
      </div>
    </main>
  )
}
