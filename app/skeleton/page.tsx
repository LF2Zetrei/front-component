'use client'
import { Skeleton } from "@/components/Skeleton"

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

function Label({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", margin: "0 0 10px" }}>{children}</p>
}

export default function SkeletonTestPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Skeleton</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/Skeleton.tsx</p>

      <SectionTitle file="shape">Shapes</SectionTitle>
      <Sub>text (radius 4) / rect (radius 10) / circle (50%)</Sub>
      <Card style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <Label>shape="text" (default) — h=16</Label>
          <Skeleton shape="text" />
        </div>
        <div>
          <Label>shape="rect" — h=80</Label>
          <Skeleton shape="rect" height={80} />
        </div>
        <div>
          <Label>shape="circle" — w=48, h=48</Label>
          <Skeleton shape="circle" width={48} height={48} />
        </div>
      </Card>

      <SectionTitle file="sizes">Custom widths and heights</SectionTitle>
      <Sub>width / height accept number (px) or string (%)</Sub>
      <Card style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div><Label>width="100%" h=16</Label><Skeleton /></div>
        <div><Label>width="60%" h=16</Label><Skeleton width="60%" /></div>
        <div><Label>width="40%" h=16</Label><Skeleton width="40%" /></div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Skeleton shape="circle" width={28} height={28} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Skeleton width="50%" height={14} />
            <Skeleton width="30%" height={12} />
          </div>
        </div>
      </Card>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Composite placeholder — user card skeleton during loading</Sub>
      <Card>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Skeleton shape="circle" width={46} height={46} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Skeleton width="45%" height={14} />
            <Skeleton width="25%" height={12} />
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <Skeleton width={60} height={24} shape="rect" />
              <Skeleton width={60} height={24} shape="rect" />
            </div>
          </div>
        </div>
      </Card>

      <SectionTitle file="real-world">Table skeleton</SectionTitle>
      <Sub>Row-by-row skeleton for a data table</Sub>
      <Card style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[100, 75, 90, 60].map((w, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Skeleton width={20} height={20} shape="rect" />
            <Skeleton width={`${w}%`} height={14} />
            <Skeleton width={50} height={14} />
          </div>
        ))}
      </Card>
      </div>
    </main>
  )
}
