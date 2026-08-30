'use client'
import { EmptyState } from "@/components/cards/EmptyState"
import { Button } from "@/components/buttons/Button"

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
    <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 12, overflow: 'hidden' }}>
      {children}
    </div>
  )
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      {children}
    </div>
  )
}

export default function EmptyStatePage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>EmptyState</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/cards/EmptyState.tsx</p>

      <SectionTitle file="full">Full — icon + title + description + action</SectionTitle>
      <Sub>All four props provided</Sub>
      <Card>
        <EmptyState
          icon={<span style={{ fontSize: 40 }}>📭</span>}
          title="No commands yet"
          description="You haven't created any commands for this bot. Add your first one to get started."
          action={<Button variant="primary">Create command</Button>}
        />
      </Card>

      <SectionTitle file="variants">Prop combinations</SectionTitle>
      <Sub>icon only + title / title + description / title + action / title only</Sub>
      <Grid>
        <Card>
          <EmptyState
            icon={<span style={{ fontSize: 32 }}>🔍</span>}
            title="No results found"
          />
        </Card>
        <Card>
          <EmptyState
            title="Nothing to show"
            description="There is no data matching your current filters. Try adjusting them."
          />
        </Card>
        <Card>
          <EmptyState
            title="No integrations"
            action={<Button variant="ghost" size="sm">Connect an integration</Button>}
          />
        </Card>
        <Card>
          <EmptyState title="Empty list" />
        </Card>
      </Grid>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Inside a table — shown when the filtered result set is empty</Sub>
      <Card>
        <div style={{ padding: '10px 16px', borderBottom: `1px solid ${C.brd}`, fontSize: 11, color: C.txm, display: 'flex', gap: 32 }}>
          <span>COMMAND</span><span>COOLDOWN</span><span>USES</span>
        </div>
        <EmptyState
          icon={<span style={{ fontSize: 28 }}>⚡</span>}
          title="No commands match your search"
          description="Try a different keyword or clear the search filter."
          action={<Button variant="ghost" size="sm">Clear filter</Button>}
        />
      </Card>
      </div>
    </main>
  )
}
