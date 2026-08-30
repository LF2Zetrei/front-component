'use client'
import { useState } from 'react'
import { Textarea } from "@/components/inputs/TextArea"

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

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      {children}
    </div>
  )
}

export default function TextareaTestPage() {
  const [value, setValue] = useState('')
  const [longValue, setLongValue] = useState('This is some pre-filled content to show how the textarea looks with text inside it.')

  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Textarea</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/inputs/TextArea.tsx</p>

      <SectionTitle file="variant">Variants</SectionTitle>
      <Sub>default / outlined / ghost</Sub>
      <Grid>
        <Textarea label="Default" variant="default" placeholder="Type something…" value={value} onChange={(e) => setValue(e.target.value)} />
        <Textarea label="Outlined" variant="outlined" placeholder="Type something…" value={value} onChange={(e) => setValue(e.target.value)} />
        <Textarea label="Ghost" variant="ghost" placeholder="Type something…" value={value} onChange={(e) => setValue(e.target.value)} />
      </Grid>

      <SectionTitle file="states">States</SectionTitle>
      <Sub>error / success / hint / disabled</Sub>
      <Grid>
        <Textarea
          label="With error"
          error="This field is required"
          placeholder="Must not be empty"
          value=""
          onChange={() => {}}
        />
        <Textarea
          label="Success"
          success
          value={longValue}
          onChange={(e) => setLongValue(e.target.value)}
        />
        <Textarea
          label="With hint"
          hint="Max 280 characters. Markdown supported."
          placeholder="Write your message…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Textarea
          label="Disabled"
          value="Cannot edit this"
          onChange={() => {}}
          disabled
        />
      </Grid>

      <SectionTitle file="rows">Row count and resize</SectionTitle>
      <Sub>rows=2 / rows=6 (default 4) / resizable=true</Sub>
      <Grid>
        <Textarea label="rows=2" rows={2} placeholder="Compact…" value={value} onChange={(e) => setValue(e.target.value)} />
        <Textarea label="rows=6" rows={6} placeholder="More space…" value={value} onChange={(e) => setValue(e.target.value)} />
        <Textarea label="resizable=true" resizable placeholder="Drag bottom-right corner to resize" value={value} onChange={(e) => setValue(e.target.value)} />
      </Grid>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Command template editor — key use case in CatBut</Sub>
      <Textarea
        label="Response template"
        hint="Available tokens: {user}, {target}, {amount}, {game}"
        placeholder="⚔️ {user} challenges {target} for {amount} points!"
        rows={3}
        resizable={false}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      </div>
    </main>
  )
}
