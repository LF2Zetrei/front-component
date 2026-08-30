'use client'
import { KeyValueList } from "@/components/cards/KeyValueList"
import { Badge } from "@/components/badges/Badges"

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

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      {children}
    </div>
  )
}

export default function KeyValueListTestPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>KeyValueList</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/cards/KeyValueList.tsx</p>

      <SectionTitle file="basic">Basic string pairs</SectionTitle>
      <Sub>Key in textMuted / value in monospace text — right-aligned</Sub>
      <Card style={{ maxWidth: 400 }}>
        <KeyValueList
          items={[
            { key: "name",             value: "!duel"        },
            { key: "cooldown",         value: "30s"          },
            { key: "requiredPrivilege",value: "viewer"       },
            { key: "created",          value: "2024-11-01"   },
          ]}
        />
      </Card>

      <SectionTitle file="rich-values">Rich value nodes</SectionTitle>
      <Sub>value accepts any ReactNode — Badge, formatted number, etc.</Sub>
      <Grid>
        <Card>
          <KeyValueList
            items={[
              { key: "status",    value: <Badge variant="success" size="sm">enabled</Badge>  },
              { key: "privilege", value: <Badge variant="warning" size="sm">mod</Badge>      },
              { key: "type",      value: <Badge variant="info" size="sm">custom</Badge>      },
            ]}
          />
        </Card>
        <Card>
          <KeyValueList
            items={[
              { key: "total uses",     value: "1,204" },
              { key: "last used",      value: "2h ago" },
              { key: "success rate",   value: "94.2%" },
              { key: "avg points won", value: "250" },
            ]}
          />
        </Card>
      </Grid>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Command detail panel — handler parameters</Sub>
      <Card>
        <p style={{ fontSize: 12, fontWeight: 600, color: C.txm, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14, marginTop: 0 }}>
          Command parameters
        </p>
        <KeyValueList
          items={[
            { key: "name",               value: "!challenge" },
            { key: "cooldown",           value: "60s" },
            { key: "requiredPrivilege",   value: <Badge variant="primary" size="sm">viewer</Badge> },
            { key: "precheckHandler",     value: "hasPoints" },
            { key: "successHandler",      value: "transferPoints" },
            { key: "failHandler",         value: "deductPoints" },
            { key: "pointsCost",          value: "100" },
            { key: "duration",            value: "30 min" },
          ]}
        />
      </Card>
      </div>
    </main>
  )
}
