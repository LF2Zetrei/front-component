'use client'
import { useState } from 'react'
import { Checkbox } from "@/components/buttons/CheckBox"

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
    <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {children}
    </div>
  )
}

export default function CheckboxTestPage() {
  const [states, setStates] = useState({
    basic: false,
    withLabel: true,
    notifications: false,
    marketing: true,
    updates: false,
  })

  const toggle = (key: keyof typeof states) =>
    setStates((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Checkbox</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/buttons/CheckBox.tsx</p>

      <SectionTitle file="states">States</SectionTitle>
      <Sub>unchecked / checked / disabled unchecked / disabled checked</Sub>
      <Card>
        <Checkbox checked={states.basic} onChange={() => toggle('basic')} label="Unchecked by default (toggle me)" />
        <Checkbox checked={states.withLabel} onChange={() => toggle('withLabel')} label="Checked by default (toggle me)" />
        <Checkbox checked={false} onChange={() => {}} disabled label="Disabled unchecked" />
        <Checkbox checked={true} onChange={() => {}} disabled label="Disabled checked" />
      </Card>

      <SectionTitle file="no-label">No label</SectionTitle>
      <Sub>Checkbox without a label node — just the box</Sub>
      <Card>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Checkbox checked={false} onChange={() => {}} />
          <Checkbox checked={true} onChange={() => {}} />
          <Checkbox checked={false} onChange={() => {}} disabled />
          <Checkbox checked={true} onChange={() => {}} disabled />
          <span style={{ fontSize: 12, color: C.txm, fontFamily: 'ui-monospace, monospace' }}>
            unchecked / checked / disabled×2
          </span>
        </div>
      </Card>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Notification preferences form</Sub>
      <Card>
        <div style={{ fontSize: 13, fontWeight: 500, color: C.tx, marginBottom: 4 }}>Email notifications</div>
        <Checkbox
          checked={states.notifications}
          onChange={() => toggle('notifications')}
          label="Chat alerts (new messages while offline)"
        />
        <Checkbox
          checked={states.marketing}
          onChange={() => toggle('marketing')}
          label="Product updates and announcements"
        />
        <Checkbox
          checked={states.updates}
          onChange={() => toggle('updates')}
          label="Weekly summary report"
        />
      </Card>
      </div>
    </main>
  )
}
