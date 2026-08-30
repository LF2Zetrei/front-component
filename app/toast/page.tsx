'use client'
import { useToast } from "@/context/ToastContext"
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
    <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 12, padding: 20 }}>
      {children}
    </div>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      {children}
    </div>
  )
}

export default function ToastTestPage() {
  const { toast } = useToast()

  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Toast</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>context/ToastContext.tsx</p>

      <SectionTitle file="variant">Variants</SectionTitle>
      <Sub>success / warning / danger / info / default — click to trigger</Sub>
      <Card>
        <Row>
          <Button variant="secondary" onClick={() => toast.success("Profile saved successfully")}>success</Button>
          <Button variant="secondary" onClick={() => toast.warning("Disk space running low")}>warning</Button>
          <Button variant="secondary" onClick={() => toast.danger("Connection failed")}>danger</Button>
          <Button variant="secondary" onClick={() => toast.info("3 new messages")}>info</Button>
          <Button variant="secondary" onClick={() => toast("Action completed")}>default</Button>
        </Row>
      </Card>

      <SectionTitle file="duration">Duration</SectionTitle>
      <Sub>duration: 1000 / 4000 (default) / 8000 / 0 (infinite — click toast to dismiss)</Sub>
      <Card>
        <Row>
          <Button variant="secondary" onClick={() => toast("Quick! (1s)", { duration: 1000 })}>1 s</Button>
          <Button variant="secondary" onClick={() => toast("Default (4s)", { duration: 4000 })}>4 s (default)</Button>
          <Button variant="secondary" onClick={() => toast("Slow (8s)", { duration: 8000 })}>8 s</Button>
          <Button variant="secondary" onClick={() => toast("Click me to dismiss", { duration: 0 })}>Infinite</Button>
        </Row>
      </Card>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Examples from typical app flows</Sub>
      <Card>
        <Row>
          <Button onClick={() => toast.success("Order created — #4892")}>Create order</Button>
          <Button variant="danger" onClick={() => toast.danger("Failed to save. Try again.")}>Save error</Button>
          <Button variant="ghost" onClick={() => toast.info("Link copied to clipboard")}>Copy link</Button>
          <Button variant="ghost" onClick={() => toast.warning("Session expires in 5 minutes")}>Session warning</Button>
        </Row>
      </Card>
      </div>
    </main>
  )
}
