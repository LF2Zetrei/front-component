"use client"
import Link from "next/link"

const C = {
  bg:     "#0D0A1A",
  bg2:    "#130E28",
  bg3:    "#1A1232",
  tx:     "#F0EBFF",
  txm:    "#8A7FA8",
  brd:    "rgba(155,109,255,.18)",
  purple: "#9B6DFF",
  pink:   "#FF6EC7",
  teal:   "#4DD9AC",
  amber:  "#FFB347",
  red:    "#FF4D5A",
  blue:   "#5AC8FF",
}

const grad = `linear-gradient(120deg, ${C.purple}, ${C.pink})`

type RouteCard = {
  href: string
  label: string
  file: string
  desc: string
  color: string
}

const GROUPS: { title: string; color: string; routes: RouteCard[] }[] = [
  {
    title: "Animations",
    color: C.purple,
    routes: [
      { href: "/animations", label: "Animations + NeonSigns", file: "components/animations/*  NeonSigns.tsx", desc: "FadeIn, FadeOut, ScrollReveal, Parallax, Carousel, Tilt, CountUp, TypeWriter, Pulse, FlipAny, InfiniteScroll, ScrollContainer, StaggerChildren, NeonSigns", color: C.purple },
      { href: "/tilt",       label: "Tilt",                  file: "components/animations/Tilt.tsx",         desc: "Static · Pendulum · Sweep · Spin — 4 modes with RAF", color: C.pink },
    ],
  },
  {
    title: "UI components",
    color: C.teal,
    routes: [
      { href: "/ui",          label: "Badge · Tabs · Select · Toggle · Tooltip · Modal", file: "multiple",                          desc: "All grouped on one page", color: C.teal   },
      { href: "/buttons",     label: "Button",         file: "components/buttons/Button.tsx",       desc: "primary · secondary · danger · ghost · icon · sizes", color: C.purple },
      { href: "/checkbox",    label: "Checkbox",       file: "components/buttons/CheckBox.tsx",     desc: "checked · unchecked · disabled · with label",         color: C.purple },
      { href: "/disclosure",  label: "Disclosure + Dropdown", file: "components/buttons/Disclosure.tsx  DropDown.tsx", desc: "All directions, flow prop, animated panels", color: C.teal },
      { href: "/inputs",      label: "Input",          file: "components/inputs/Inputs.tsx",        desc: "default · outlined · ghost · error · success · hint",  color: C.blue   },
      { href: "/textarea",    label: "Textarea",       file: "components/inputs/TextArea.tsx",      desc: "variants · states · rows · resizable",                color: C.blue   },
      { href: "/toast",       label: "Toast",          file: "context/ToastContext.tsx",             desc: "success · warning · danger · info · default · duration", color: C.amber  },
    ],
  },
  {
    title: "Data display",
    color: C.amber,
    routes: [
      { href: "/table",        label: "Table",         file: "components/Tabs/Table.tsx",           desc: "clickable rows · static · with Badge content",        color: C.purple },
      { href: "/stat",         label: "Stat",          file: "components/cards/Stat.tsx",           desc: "CountUp animation · string values · icons",           color: C.teal   },
      { href: "/keyvaluelist", label: "KeyValueList",  file: "components/cards/KeyValueList.tsx",   desc: "key/value pairs with rich ReactNode values",          color: C.teal   },
      { href: "/codeblock",    label: "CodeBlock",     file: "components/cards/CodeBlock.tsx",      desc: "always-dark · language label · copy button",          color: C.txm    },
      { href: "/skeleton",     label: "Skeleton",      file: "components/Skeleton.tsx",             desc: "text · rect · circle — composite placeholder",        color: C.txm    },
      { href: "/emptystate",   label: "EmptyState",    file: "components/cards/EmptyState.tsx",     desc: "icon · title · description · action combinations",    color: C.txm    },
    ],
  },
  {
    title: "Layout & media",
    color: C.blue,
    routes: [
      { href: "/navbars",  label: "NavBar",  file: "components/navBars/NavBar.tsx",    desc: "horizontal · vertical · Brand · Group · Spacer · Separator", color: C.blue  },
      { href: "/avatar",   label: "Avatar",  file: "components/Images/Avatar.tsx",     desc: "sm · md · lg · src image · fallback text",                  color: C.pink  },
      { href: "/cards",    label: "Card",    file: "components/cards/Card.tsx",         desc: "variants · hover effects · neon border",                    color: C.purple },
      { href: "/videos",   label: "Video",   file: "components/videos/*",              desc: "VideoPlayer + all control sub-components",                  color: C.red   },
      { href: "/device",   label: "Device",  file: "components/device/*",              desc: "Phone / Desktop frame wrappers",                            color: C.txm   },
    ],
  },
  {
    title: "Theme & demos",
    color: C.pink,
    routes: [
      { href: "/colors",   label: "Colors / Theme", file: "shared/themes.ts  types/themes.ts", desc: "3-layer palette — Couche 0 → Couche 1 → Couche 2 → Couche 3", color: C.purple },
      { href: "/linktree", label: "Linktree demo",  file: "app/linktree/page.tsx",               desc: "Full page demo — Twitch streamer profile with all components",  color: C.pink   },
      { href: "/badges",   label: "Badges",         file: "components/badges/Badges.tsx",        desc: "All variants and sizes",                                         color: C.amber  },
    ],
  },
]

function RouteCard({ href, label, file, desc, color }: RouteCard) {
  return (
    <Link
      href={href}
      style={{
        display: "block",
        background: C.bg2,
        border: `1px solid ${C.brd}`,
        borderRadius: 12,
        padding: "16px 18px",
        textDecoration: "none",
        transition: "border-color 0.15s, background 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}66`
        ;(e.currentTarget as HTMLAnchorElement).style.background = C.bg3
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = C.brd
        ;(e.currentTarget as HTMLAnchorElement).style.background = C.bg2
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: C.tx }}>{label}</span>
        <span style={{ fontSize: 10, color, fontFamily: "ui-monospace, monospace", background: `${color}18`, padding: "1px 6px", borderRadius: 4 }}>{href}</span>
      </div>
      <div style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace", marginBottom: 6 }}>{file}</div>
      <div style={{ fontSize: 12, color: C.txm }}>{desc}</div>
    </Link>
  )
}

export default function HomePage() {
  const total = GROUPS.reduce((n, g) => n + g.routes.length, 0)

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.tx, fontFamily: "system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{ background: C.bg2, borderBottom: `1px solid ${C.brd}`, padding: "18px 48px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🐱</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 17 }}>CatBut</div>
            <div style={{ fontSize: 11, color: C.txm }}>Component library — dev test hub</div>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
            {total} pages · {GROUPS.length} groups
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "56px 32px 80px" }}>

        {/* Hero */}
        <div style={{ marginBottom: 56 }}>
          <h1 style={{ fontSize: 32, fontWeight: 600, margin: "0 0 8px", background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Test pages
          </h1>
          <p style={{ color: C.txm, fontSize: 14, margin: 0 }}>
            Click any card to open its dedicated test page.
          </p>
        </div>

        {/* Groups */}
        {GROUPS.map((group) => (
          <div key={group.title} style={{ marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: group.color, boxShadow: `0 0 8px ${group.color}` }} />
              <h2 style={{ fontSize: 13, fontWeight: 600, color: group.color, textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>
                {group.title}
              </h2>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${group.color}33, transparent)` }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
              {group.routes.map((r) => (
                <RouteCard key={r.href} {...r} />
              ))}
            </div>
          </div>
        ))}

        {/* Footer */}
        <div style={{ marginTop: 40, paddingTop: 24, borderTop: `1px solid ${C.brd}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: C.txm }}>CatBut component library</span>
          <span style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
            Next.js {"{"}App Router{"}"} · React 19 · TypeScript
          </span>
        </div>
      </div>
    </div>
  )
}
