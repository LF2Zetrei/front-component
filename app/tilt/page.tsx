'use client'
import { useState } from 'react'
import { useTheme } from "@/context/ThemeContext"
import { Button } from "@/components/buttons/Button"
import { Badge } from "@/components/badges/Badges"
import { Tilt } from "@/components/animations/Tilt"

// ── Palette ───────────────────────────────────────────────────────────────────
const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  bg3:    "#1A1233",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
  green:  "#3DDB85",
  amber:  "#F5A623",
  red:    "#E74C3C",
  cyan:   "#4DD9F5",
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function SectionTitle({ children, file }: { children: string; file: string }) {
  return (
    <div style={{ marginBottom: 24, marginTop: 64 }}>
      <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: 'uppercase' }}>
        {file}
      </p>
      <h2 style={{ fontSize: 22, fontWeight: 500, color: C.tx, margin: 0 }}>{children}</h2>
      <div style={{ height: 1, background: `linear-gradient(90deg, ${C.purple}55, transparent)`, marginTop: 10 }} />
    </div>
  )
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 12, color: C.txm, marginBottom: 16, marginTop: 20, fontFamily: 'ui-monospace, monospace' }}>
      {children}
    </p>
  )
}

function Row({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', ...style }}>
      {children}
    </div>
  )
}

// Carte de démo — label + le contenu tilté au centre
function DemoCard({
  label,
  sub,
  children,
  style,
}: {
  label: string
  sub?: string
  children: React.ReactNode
  style?: React.CSSProperties
}) {
  return (
    <div style={{
      background: C.bg2,
      border: `1px solid ${C.brd}`,
      borderRadius: 16,
      padding: '28px 24px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 18,
      minWidth: 160,
      ...style,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 80 }}>
        {children}
      </div>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 12, fontWeight: 500, color: C.tx, margin: '0 0 2px', fontFamily: 'ui-monospace, monospace' }}>
          {label}
        </p>
        {sub && <p style={{ fontSize: 11, color: C.txm, margin: 0 }}>{sub}</p>}
      </div>
    </div>
  )
}

// Un objet visuel réutilisable pour tester les tilts
function Box({ color = C.purple, size = 56, text }: { color?: string; size?: number; text?: string }) {
  return (
    <div style={{
      width: size, height: size,
      borderRadius: size * 0.22,
      background: `linear-gradient(135deg, ${color}cc, ${color}66)`,
      border: `1.5px solid ${color}`,
      boxShadow: `0 0 16px ${color}44`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.32, color: '#fff', fontWeight: 700,
    }}>
      {text}
    </div>
  )
}

function Icon({ emoji, size = 48 }: { emoji: string; size?: number }) {
  return <span style={{ fontSize: size, lineHeight: 1, display: 'block' }}>{emoji}</span>
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function TiltTestPage() {
  const { themeName, setThemeName } = useTheme()

  // Contrôles interactifs
  const [staticAngle, setStaticAngle] = useState(15)
  const [pendSpeed, setPendSpeed] = useState(30)
  const [pendFrom, setPendFrom] = useState(-12)
  const [pendTo, setPendTo] = useState(12)
  const [spinSpeed, setSpinSpeed] = useState(180)
  const [spinDir, setSpinDir] = useState<'cw' | 'ccw'>('cw')
  const [spinTurns, setSpinTurns] = useState(1)
  const [sweepKey, setSweepKey] = useState(0) // forcer le rejeu de sweep

  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.tx, fontFamily: 'system-ui, sans-serif' }}>

      {/* Header */}
      <div style={{
        background: C.bg2,
        borderBottom: `1px solid ${C.brd}`,
        padding: '18px 48px',
        position: 'sticky', top: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Tilt</span>
        <span style={{ marginLeft: 'auto', fontSize: 12, color: C.txm, fontFamily: 'ui-monospace, monospace' }}>
          static · pendulum · sweep · spin
        </span>
        <Button
          variant="outline" size="sm" icon="Sun"
          onClick={() => setThemeName(themeName === 'dark' ? 'light' : 'dark')}
        >
          {themeName === 'dark' ? 'Light' : 'Dark'}
        </Button>
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 32px 120px' }}>

        {/* ── STATIC ─────────────────────────────────────────────────────── */}
        <SectionTitle file="Tilt.tsx · mode='static'">Static — angle fixe</SectionTitle>
        <Sub>mode=&quot;static&quot; angle={"{n}"} — inclinaison figée, aucun requestAnimationFrame</Sub>

        <Row>
          {([-30, -15, -5, 0, 5, 15, 30] as const).map((a) => (
            <DemoCard key={a} label={`angle=${a}`}>
              <Tilt mode="static" angle={a}>
                <Box color={a === 0 ? C.txm : a > 0 ? C.purple : C.cyan} text={`${a}°`} />
              </Tilt>
            </DemoCard>
          ))}
        </Row>

        <Sub>angle interactif — glissière</Sub>
        <div style={{
          background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 16,
          padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
        }}>
          <Tilt mode="static" angle={staticAngle}>
            <Box color={C.purple} size={72} text={`${staticAngle}°`} />
          </Tilt>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', maxWidth: 340 }}>
            <span style={{ fontSize: 11, color: C.txm, width: 32, textAlign: 'right' }}>-90°</span>
            <input
              type="range" min={-90} max={90} value={staticAngle}
              onChange={(e) => setStaticAngle(Number(e.target.value))}
              style={{ flex: 1, accentColor: C.purple }}
            />
            <span style={{ fontSize: 11, color: C.txm, width: 32 }}>90°</span>
            <Badge variant="primary" appearance="neon" size="sm">{staticAngle}°</Badge>
          </div>
        </div>

        <Sub>Cas d&apos;usage — cartes et icônes inclinées à des angles différents</Sub>
        <Row>
          <DemoCard label="angle=-6" sub="légère inclinaison">
            <Tilt mode="static" angle={-6}>
              <div style={{
                width: 80, height: 100, borderRadius: 10,
                background: `linear-gradient(145deg, ${C.purple}33, ${C.purple}11)`,
                border: `1px solid ${C.purple}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
              }}>🃏</div>
            </Tilt>
          </DemoCard>

          <DemoCard label="angle=8" sub="carte retournée">
            <Tilt mode="static" angle={8}>
              <div style={{
                width: 80, height: 100, borderRadius: 10,
                background: `linear-gradient(145deg, ${C.cyan}33, ${C.cyan}11)`,
                border: `1px solid ${C.cyan}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
              }}>🎴</div>
            </Tilt>
          </DemoCard>

          <DemoCard label="angle=-45" sub="pastille">
            <Tilt mode="static" angle={-45}>
              <Box color={C.amber} size={52} text="★" />
            </Tilt>
          </DemoCard>

          <DemoCard label="angle=45" sub="losange">
            <Tilt mode="static" angle={45}>
              <Box color={C.green} size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="angle=-12" sub="badge penché">
            <Tilt mode="static" angle={-12}>
              <Badge variant="danger" appearance="neon">BAN</Badge>
            </Tilt>
          </DemoCard>

          <DemoCard label="angle=20" sub="texte incliné">
            <Tilt mode="static" angle={20}>
              <span style={{ fontSize: 22, fontWeight: 800, color: C.purple, letterSpacing: -1 }}>
                LIVE
              </span>
            </Tilt>
          </DemoCard>
        </Row>

        {/* ── PENDULUM ───────────────────────────────────────────────────── */}
        <SectionTitle file="Tilt.tsx · mode='pendulum'">Pendulum — oscillation sinusoïdale continue</SectionTitle>
        <Sub>mode=&quot;pendulum&quot; angleFrom={"{n}"} angleTo={"{n}"} speed={"{°/s}"} — va-et-vient fluide à vitesse constante</Sub>

        <Row>
          <DemoCard label="angleFrom=-5 angleTo=5" sub="balancement doux">
            <Tilt mode="pendulum" angleFrom={-5} angleTo={5} speed={20}>
              <Icon emoji="🕰️" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="angleFrom=-20 angleTo=20" sub="amplitude forte">
            <Tilt mode="pendulum" angleFrom={-20} angleTo={20} speed={40}>
              <Icon emoji="⚓" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="speed=10" sub="très lent">
            <Tilt mode="pendulum" angleFrom={-8} angleTo={8} speed={10}>
              <Icon emoji="🌊" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="speed=80" sub="rapide">
            <Tilt mode="pendulum" angleFrom={-15} angleTo={15} speed={80}>
              <Icon emoji="🔔" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="asymétrique" sub="from=-3 to=18">
            <Tilt mode="pendulum" angleFrom={-3} angleTo={18} speed={30}>
              <Icon emoji="🎵" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="Box inclinée">
            <Tilt mode="pendulum" angleFrom={-10} angleTo={10} speed={25}>
              <Box color={C.cyan} size={56} text="~" />
            </Tilt>
          </DemoCard>
        </Row>

        <Sub>Pendulum interactif — ajuste amplitude et vitesse</Sub>
        <div style={{
          background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 16,
          padding: 32, display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 120, minHeight: 100 }}>
            <Tilt mode="pendulum" angleFrom={pendFrom} angleTo={pendTo} speed={pendSpeed}>
              <Icon emoji="⏳" size={56} />
            </Tilt>
          </div>

          <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'angleFrom', value: pendFrom, set: setPendFrom, min: -90, max: 0 },
              { label: 'angleTo',   value: pendTo,   set: setPendTo,   min: 0,   max: 90 },
              { label: 'speed (°/s)', value: pendSpeed, set: setPendSpeed, min: 5, max: 120 },
            ].map(({ label, value, set, min, max }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 11, color: C.txm, fontFamily: 'ui-monospace, monospace', width: 100, flexShrink: 0 }}>{label}</span>
                <input
                  type="range" min={min} max={max} value={value}
                  onChange={(e) => set(Number(e.target.value))}
                  style={{ flex: 1, accentColor: C.purple }}
                />
                <Badge variant="primary" appearance="accent" size="sm" style={{ width: 44, justifyContent: 'flex-end' }}>
                  {value}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* ── SWEEP ──────────────────────────────────────────────────────── */}
        <SectionTitle file="Tilt.tsx · mode='sweep'">Sweep — trajet unique de A vers B</SectionTitle>
        <Sub>mode=&quot;sweep&quot; — s&apos;anime une seule fois de angleFrom vers angleTo, puis se fige</Sub>

        <Row>
          <DemoCard key={`intro-${sweepKey}`} label="from=0 to=30" sub="inclinaison intro">
            <Tilt mode="sweep" angleFrom={0} angleTo={30} speed={45} key={sweepKey}>
              <Icon emoji="🚀" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard key={`drop-${sweepKey}`} label="from=-45 to=0" sub="retombée">
            <Tilt mode="sweep" angleFrom={-45} angleTo={0} speed={60} key={sweepKey}>
              <Icon emoji="🍂" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard key={`fast-${sweepKey}`} label="speed=180" sub="rapide">
            <Tilt mode="sweep" angleFrom={-20} angleTo={20} speed={180} key={sweepKey}>
              <Box color={C.amber} size={52} text="!" />
            </Tilt>
          </DemoCard>

          <DemoCard key={`slow-${sweepKey}`} label="speed=15" sub="très lent">
            <Tilt mode="sweep" angleFrom={0} angleTo={-25} speed={15} key={sweepKey}>
              <Icon emoji="🌅" size={52} />
            </Tilt>
          </DemoCard>
        </Row>

        <div style={{ marginTop: 16 }}>
          <Button
            variant="outline"
            size="sm"
            icon="RefreshCw"
            onClick={() => setSweepKey((k) => k + 1)}
          >
            Rejouer les sweep
          </Button>
          <span style={{ fontSize: 11, color: C.txm, marginLeft: 12, fontFamily: 'ui-monospace, monospace' }}>
            (key={sweepKey} — un nouveau key force le remontage du composant)
          </span>
        </div>

        {/* ── SPIN ───────────────────────────────────────────────────────── */}
        <SectionTitle file="Tilt.tsx · mode='spin'">Spin — rotation continue en boucle</SectionTitle>
        <Sub>mode=&quot;spin&quot; turns={"{n}"} direction=&quot;cw|ccw&quot; speed={"{°/s}"} — tourne à l&apos;infini</Sub>

        <Row>
          <DemoCard label="cw · speed=90" sub="1 tour/4s">
            <Tilt mode="spin" speed={90} direction="cw">
              <Box color={C.purple} size={56} text="↻" />
            </Tilt>
          </DemoCard>

          <DemoCard label="ccw · speed=90" sub="sens antihoraire">
            <Tilt mode="spin" speed={90} direction="ccw">
              <Box color={C.cyan} size={56} text="↺" />
            </Tilt>
          </DemoCard>

          <DemoCard label="speed=360" sub="1 tour/s">
            <Tilt mode="spin" speed={360} direction="cw">
              <Icon emoji="🌀" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="speed=30" sub="très lent">
            <Tilt mode="spin" speed={30} direction="cw">
              <Icon emoji="🌍" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="turns=3" sub="3 tours / boucle">
            <Tilt mode="spin" speed={270} direction="cw" turns={3}>
              <Icon emoji="⚙️" size={52} />
            </Tilt>
          </DemoCard>

          <DemoCard label="speed=720" sub="turbo">
            <Tilt mode="spin" speed={720} direction="ccw">
              <Box color={C.red} size={48} text="!" />
            </Tilt>
          </DemoCard>
        </Row>

        <Sub>Spin interactif</Sub>
        <div style={{
          background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 16,
          padding: 32, display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 100, minHeight: 100 }}>
            <Tilt mode="spin" speed={spinSpeed} direction={spinDir} turns={spinTurns}>
              <Box color={spinDir === 'cw' ? C.purple : C.cyan} size={64} text={spinDir === 'cw' ? '↻' : '↺'} />
            </Tilt>
          </div>

          <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, color: C.txm, fontFamily: 'ui-monospace, monospace', width: 100, flexShrink: 0 }}>direction</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <Button
                  size="sm"
                  variant={spinDir === 'cw' ? 'primary' : 'outline'}
                  onClick={() => setSpinDir('cw')}
                >↻ cw</Button>
                <Button
                  size="sm"
                  variant={spinDir === 'ccw' ? 'primary' : 'outline'}
                  onClick={() => setSpinDir('ccw')}
                >↺ ccw</Button>
              </div>
            </div>

            {[
              { label: 'speed (°/s)', value: spinSpeed, set: setSpinSpeed, min: 10, max: 720 },
              { label: 'turns',       value: spinTurns, set: setSpinTurns, min: 1,  max: 10 },
            ].map(({ label, value, set, min, max }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 11, color: C.txm, fontFamily: 'ui-monospace, monospace', width: 100, flexShrink: 0 }}>{label}</span>
                <input
                  type="range" min={min} max={max} value={value}
                  onChange={(e) => set(Number(e.target.value))}
                  style={{ flex: 1, accentColor: C.purple }}
                />
                <Badge variant="primary" appearance="accent" size="sm" style={{ width: 44, justifyContent: 'flex-end' }}>
                  {value}
                </Badge>
              </div>
            ))}

            <p style={{ fontSize: 11, color: C.txm, margin: 0, fontFamily: 'ui-monospace, monospace' }}>
              1 boucle = {spinTurns} tour{spinTurns > 1 ? 's' : ''} = {(360 * spinTurns / spinSpeed).toFixed(2)}s
            </p>
          </div>
        </div>

        {/* ── COMPOSITION ────────────────────────────────────────────────── */}
        <SectionTitle file="Tilt.tsx">Composition — Tilt imbriqués &amp; cas concrets</SectionTitle>

        <Sub>Tilts imbriqués — effet de parallaxe combiné</Sub>
        <Row>
          <DemoCard label="pendulum + static" sub="pendule incliné">
            <Tilt mode="pendulum" angleFrom={-8} angleTo={8} speed={20}>
              <Tilt mode="static" angle={15}>
                <Icon emoji="🎪" size={52} />
              </Tilt>
            </Tilt>
          </DemoCard>

          <DemoCard label="spin + static" sub="roue orientée">
            <Tilt mode="static" angle={-20}>
              <Tilt mode="spin" speed={120} direction="cw">
                <Icon emoji="☸️" size={52} />
              </Tilt>
            </Tilt>
          </DemoCard>

          <DemoCard label="pendulum lents" sub="3 amplitudes">
            <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Tilt mode="pendulum" angleFrom={-15} angleTo={15} speed={12} style={{ position: 'absolute' }}>
                <Box color={C.purple} size={70} />
              </Tilt>
              <Tilt mode="pendulum" angleFrom={-10} angleTo={10} speed={18} style={{ position: 'absolute' }}>
                <Box color={C.cyan} size={50} />
              </Tilt>
              <Tilt mode="pendulum" angleFrom={-5} angleTo={5} speed={25} style={{ position: 'absolute' }}>
                <Box color={C.green} size={30} />
              </Tilt>
            </div>
          </DemoCard>
        </Row>

        <Sub>Grille de logos — chaque carte a un Tilt statique différent</Sub>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
          gap: 16,
        }}>
          {([
            { emoji: '⚛️',  angle: -6,  label: 'React' },
            { emoji: '▲',   angle: 4,   label: 'Next.js' },
            { emoji: '🟦',  angle: -3,  label: 'TypeScript' },
            { emoji: '🐳',  angle: 7,   label: 'Docker' },
            { emoji: '🟢',  angle: -5,  label: 'Node.js' },
            { emoji: '🐘',  angle: 3,   label: 'PostgreSQL' },
          ] as const).map(({ emoji, angle, label }) => (
            <div key={label} style={{
              background: C.bg2, border: `1px solid ${C.brd}`,
              borderRadius: 12, padding: '20px 12px 14px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
            }}>
              <Tilt mode="static" angle={angle}>
                <span style={{ fontSize: 36 }}>{emoji}</span>
              </Tilt>
              <span style={{ fontSize: 11, color: C.txm }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: 'center', paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Tilt · static · pendulum · sweep · spin
          </p>
        </div>

      </div>
    </div>
  )
}
