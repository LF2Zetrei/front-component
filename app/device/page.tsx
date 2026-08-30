'use client'

import { Button } from "@/components/buttons/Button"
import { useTheme } from "@/context/ThemeContext"
import { DeviceFrame } from "@/components/device/DeviceFrame"
import { DesktopBarMacOS } from "@/components/device/DesktopBarMacOS"
import { DesktopBarWindows } from "@/components/device/DesktopBarWindows"
import { DesktopBarGeneric } from "@/components/device/DesktopBarGeneric"
import { PhoneNotchIOS } from "@/components/device/PhoneNotchIOS"
import { PhoneCameraAndroid } from "@/components/device/PhoneCameraAndroid"
import { PhoneGenericTop } from "@/components/device/PhoneGenericTop"
import { PhoneHomeIndicatorIOS } from "@/components/device/PhoneHomeIndicatorIOS"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
  pink:   "#FF6EC7",
  teal:   "#4DD9AC",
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
    <p style={{ fontSize: 12, color: C.txm, marginBottom: 12, marginTop: 20, fontFamily: "ui-monospace, monospace" }}>
      {children}
    </p>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 32, marginBottom: 8 }}>
      {children}
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", textAlign: "center", marginTop: 10, marginBottom: 0 }}>
      {children}
    </p>
  )
}

function PhoneContent({ bg = '#111' }: { bg?: string }) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: bg,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg, ${C.purple}, ${C.pink})` }} />
      <span style={{ fontSize: 13, color: C.tx, fontWeight: 500 }}>CatBut</span>
      <span style={{ fontSize: 11, color: C.txm }}>Stream dashboard</span>
    </div>
  )
}

function DesktopContent({ bg = '#1a1530' }: { bg?: string }) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
    }}>
      <div style={{ width: 80, height: 60, borderRadius: 8, background: `linear-gradient(135deg, ${C.purple}44, ${C.teal}44)`, border: `1px solid ${C.brd}` }} />
      <div>
        <p style={{ margin: 0, fontWeight: 500, color: C.tx, fontSize: 14 }}>Dashboard</p>
        <p style={{ margin: '4px 0 0', fontSize: 12, color: C.txm }}>catbut.gg</p>
      </div>
    </div>
  )
}

export default function DeviceTestPage() {
  const { themeName, setThemeName } = useTheme()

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
        <span style={{ fontWeight: 500, fontSize: 16, color: C.tx }}>CatBut — Device</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
          DeviceFrame · phone · desktop · free · chrome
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

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 32px 120px" }}>

        {/* ── PHONE STYLES ─────────────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Phone — styles iOS · Android · Generic</SectionTitle>
        <Sub>type=&quot;phone&quot; phoneStyle=&quot;ios&quot; | &quot;android&quot; | &quot;generic&quot;</Sub>

        <Row>
          <div>
            <DeviceFrame type="phone" phoneStyle="ios">
              <PhoneContent />
            </DeviceFrame>
            <Label>phoneStyle=&quot;ios&quot;</Label>
          </div>

          <div>
            <DeviceFrame type="phone" phoneStyle="android">
              <PhoneContent bg="#0d1117" />
            </DeviceFrame>
            <Label>phoneStyle=&quot;android&quot;</Label>
          </div>

          <div>
            <DeviceFrame type="phone" phoneStyle="generic">
              <PhoneContent bg="#12101f" />
            </DeviceFrame>
            <Label>phoneStyle=&quot;generic&quot;</Label>
          </div>
        </Row>

        {/* ── PHONE SANS CHROME ────────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Phone — showHeader / showFooter</SectionTitle>
        <Sub>showHeader=false | showFooter=false — masquer notch ou home indicator</Sub>

        <Row>
          <div>
            <DeviceFrame type="phone" phoneStyle="ios" showHeader={false} showFooter={false}>
              <PhoneContent />
            </DeviceFrame>
            <Label>showHeader=false showFooter=false</Label>
          </div>

          <div>
            <DeviceFrame type="phone" phoneStyle="ios" showFooter={false}>
              <PhoneContent />
            </DeviceFrame>
            <Label>showFooter=false</Label>
          </div>

          <div>
            <DeviceFrame type="phone" phoneStyle="ios" showHeader={false}>
              <PhoneContent />
            </DeviceFrame>
            <Label>showHeader=false</Label>
          </div>
        </Row>

        {/* ── PHONE TAILLE CUSTOM ──────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Phone — dimensions personnalisées</SectionTitle>
        <Sub>width / height — tailles sur mesure</Sub>

        <Row>
          <div>
            <DeviceFrame type="phone" phoneStyle="ios" width={200} height={420}>
              <PhoneContent />
            </DeviceFrame>
            <Label>200 × 420</Label>
          </div>

          <div>
            <DeviceFrame type="phone" phoneStyle="android" width={240} height={500}>
              <PhoneContent bg="#0d1117" />
            </DeviceFrame>
            <Label>240 × 500 (défaut)</Label>
          </div>

          <div>
            <DeviceFrame type="phone" phoneStyle="generic" width={320} height={640}>
              <PhoneContent bg="#12101f" />
            </DeviceFrame>
            <Label>320 × 640</Label>
          </div>
        </Row>

        {/* ── DESKTOP STYLES ───────────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Desktop — styles macOS · Windows · Generic</SectionTitle>
        <Sub>type=&quot;desktop&quot; desktopStyle=&quot;macos&quot; | &quot;windows&quot; | &quot;generic&quot;</Sub>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div>
            <DeviceFrame type="desktop" desktopStyle="macos" width="100%" height={280}>
              <DesktopContent />
            </DeviceFrame>
            <Label>desktopStyle=&quot;macos&quot;</Label>
          </div>

          <div>
            <DeviceFrame type="desktop" desktopStyle="windows" width="100%" height={280}>
              <DesktopContent bg="#100d20" />
            </DeviceFrame>
            <Label>desktopStyle=&quot;windows&quot;</Label>
          </div>

          <div>
            <DeviceFrame type="desktop" desktopStyle="generic" width="100%" height={280}>
              <DesktopContent bg="#0f0c1d" />
            </DeviceFrame>
            <Label>desktopStyle=&quot;generic&quot;</Label>
          </div>
        </div>

        {/* ── DESKTOP HEADER CUSTOM ────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Desktop — header personnalisé</SectionTitle>
        <Sub>header prop — remplace la barre OS par défaut par du contenu custom</Sub>

        <DeviceFrame
          type="desktop"
          width="100%"
          height={260}
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: '#1a1030', borderBottom: `1px solid ${C.brd}` }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.purple, opacity: 0.5 }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.purple, opacity: 0.5 }} />
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.purple, opacity: 0.5 }} />
              <span style={{ flex: 1, textAlign: 'center', fontSize: 12, color: C.txm }}>Mon header custom</span>
            </div>
          }
        >
          <DesktopContent />
        </DeviceFrame>

        {/* ── FREE TYPE ────────────────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Type &quot;free&quot; — conteneur libre</SectionTitle>
        <Sub>type=&quot;free&quot; — pas de chrome OS, juste une boîte avec overflow hidden</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              type=&quot;free&quot; width=280 height=160
            </p>
            <DeviceFrame type="free" width={240} height={140}>
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${C.purple}22, ${C.pink}22)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: C.tx, fontSize: 13 }}>contenu libre</span>
              </div>
            </DeviceFrame>
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: 20 }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 12, marginTop: 0 }}>
              type=&quot;free&quot; avec header + footer
            </p>
            <DeviceFrame
              type="free"
              width={240}
              height={140}
              header={<div style={{ height: 28, background: C.purple + '33', display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: 11, color: C.txm }}>header</div>}
              footer={<div style={{ height: 24, background: C.teal + '22', display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: 11, color: C.txm }}>footer</div>}
            >
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: C.txm, fontSize: 12 }}>children</span>
              </div>
            </DeviceFrame>
          </div>
        </div>

        {/* ── CHROME ISOLÉ ─────────────────────────────────── */}
        <SectionTitle file="DesktopBarMacOS.tsx · DesktopBarWindows.tsx · DesktopBarGeneric.tsx">Barres desktop — composants isolés</SectionTitle>
        <Sub>Props url / title / children — aperçu de chaque barre séparément</Sub>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarMacOS — url par défaut</p>
            <DesktopBarMacOS />
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarMacOS — url=&quot;catbut.gg/stream&quot;</p>
            <DesktopBarMacOS url="catbut.gg/stream" />
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarMacOS — children custom</p>
            <DesktopBarMacOS>
              <div style={{ display: 'flex', gap: 6 }}>
                {['Fichier', 'Édition', 'Affichage'].map(m => (
                  <span key={m} style={{ fontSize: 11, padding: '2px 8px', color: '#6B6280', cursor: 'pointer' }}>{m}</span>
                ))}
              </div>
            </DesktopBarMacOS>
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarWindows — title par défaut</p>
            <DesktopBarWindows />
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarWindows — title=&quot;Mon Application&quot;</p>
            <DesktopBarWindows title="Mon Application" />
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarGeneric — title par défaut</p>
            <DesktopBarGeneric />
          </div>

          <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", padding: '10px 14px', margin: 0 }}>DesktopBarGeneric — title=&quot;Dashboard&quot;</p>
            <DesktopBarGeneric title="Dashboard" />
          </div>

        </div>

        {/* ── CHROME PHONE ISOLÉ ───────────────────────────── */}
        <SectionTitle file="PhoneNotchIOS.tsx · PhoneCameraAndroid.tsx · PhoneGenericTop.tsx · PhoneHomeIndicatorIOS.tsx">Chrome téléphone — composants isolés</SectionTitle>
        <Sub>Chaque élément affiché dans un cadre téléphone minimaliste</Sub>

        <Row>

          <div>
            <div style={{ position: 'relative', width: 160, height: 60, background: '#0a0a0a', borderRadius: 12, overflow: 'hidden' }}>
              <PhoneNotchIOS />
            </div>
            <Label>PhoneNotchIOS</Label>
          </div>

          <div>
            <div style={{ position: 'relative', width: 160, height: 60, background: '#0a0a0a', borderRadius: 12, overflow: 'hidden' }}>
              <PhoneCameraAndroid />
            </div>
            <Label>PhoneCameraAndroid</Label>
          </div>

          <div>
            <div style={{ position: 'relative', width: 160, height: 60, background: '#0a0a0a', borderRadius: 12, overflow: 'hidden' }}>
              <PhoneGenericTop />
            </div>
            <Label>PhoneGenericTop</Label>
          </div>

          <div>
            <div style={{ position: 'relative', width: 160, height: 60, background: '#0a0a0a', borderRadius: 12, overflow: 'hidden' }}>
              <PhoneHomeIndicatorIOS />
            </div>
            <Label>PhoneHomeIndicatorIOS</Label>
          </div>

        </Row>

        {/* ── CAS RÉELS ────────────────────────────────────── */}
        <SectionTitle file="DeviceFrame.tsx">Cas réels — composition</SectionTitle>
        <Sub>Exemples d&apos;usage concrets combinant type phone + desktop</Sub>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 32 }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <DeviceFrame
              type="phone"
              phoneStyle="ios"
              width={220}
              height={440}
              header={
                <div style={{ paddingTop: 32, textAlign: 'center' }}>
                  <span style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>CatBut</span>
                </div>
              }
            >
              <div style={{ width: '100%', height: '100%', background: '#0d0b1a', display: 'flex', flexDirection: 'column', gap: 10, padding: '70px 12px 32px', boxSizing: 'border-box' }}>
                {['Stream actif', 'Chat replay', 'Clips récents'].map(item => (
                  <div key={item} style={{ background: 'rgba(155,109,255,.12)', borderRadius: 10, padding: '10px 14px', fontSize: 12, color: C.tx }}>{item}</div>
                ))}
              </div>
            </DeviceFrame>
            <Label>iOS — header custom, liste</Label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <DeviceFrame type="desktop" desktopStyle="macos" width="100%" height={240} showFooter={false}>
              <div style={{ width: '100%', height: '100%', background: '#0f0c1d', display: 'grid', gridTemplateColumns: '140px 1fr', overflow: 'hidden' }}>
                <div style={{ background: 'rgba(155,109,255,.06)', borderRight: `1px solid ${C.brd}`, padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {['Dashboard', 'Stream', 'Clips', 'Chat', 'Stats'].map(item => (
                    <div key={item} style={{ fontSize: 12, color: C.txm, padding: '6px 8px', borderRadius: 6 }}>{item}</div>
                  ))}
                </div>
                <div style={{ padding: 16 }}>
                  <p style={{ margin: 0, fontWeight: 500, color: C.tx, fontSize: 14 }}>Dashboard</p>
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: C.txm }}>catbut.gg · 1.2k viewers en direct</p>
                  <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                    <div style={{ flex: 1, background: `${C.purple}22`, borderRadius: 8, padding: '8px 12px' }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: C.purple, fontFamily: 'ui-monospace, monospace' }}>1.2k</p>
                      <p style={{ margin: '2px 0 0', fontSize: 11, color: C.txm }}>viewers</p>
                    </div>
                    <div style={{ flex: 1, background: `${C.pink}22`, borderRadius: 8, padding: '8px 12px' }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: C.pink, fontFamily: 'ui-monospace, monospace' }}>87</p>
                      <p style={{ margin: '2px 0 0', fontSize: 11, color: C.txm }}>subs</p>
                    </div>
                    <div style={{ flex: 1, background: `${C.teal}22`, borderRadius: 8, padding: '8px 12px' }}>
                      <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: C.teal, fontFamily: 'ui-monospace, monospace' }}>5.2k</p>
                      <p style={{ margin: '2px 0 0', fontSize: 11, color: C.txm }}>bits</p>
                    </div>
                  </div>
                </div>
              </div>
            </DeviceFrame>
            <Label>macOS — barre latérale + stats</Label>
          </div>

        </div>

        {/* Footer */}
        <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
          <p style={{ fontSize: 12, color: C.txm }}>
            CatBut · Device · DeviceFrame · DesktopBarMacOS · DesktopBarWindows · DesktopBarGeneric · PhoneNotchIOS · PhoneCameraAndroid · PhoneGenericTop · PhoneHomeIndicatorIOS
          </p>
        </div>

      </div>
    </div>
  )
}
