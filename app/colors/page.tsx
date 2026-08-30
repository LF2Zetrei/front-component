import type { ReactNode } from "react"
import {
    hex, named,
    linearGradient, radialGradient, conicGradient,
    toCSS, toTextCSS, toBorderCSS,
} from "@/lib/colors"
import type { Color } from "@/lib/colors"

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
    bg:     "#0D0A1A",
    bg2:    "#130E28",
    bgc:    "#1A1232",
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

// ─── Helpers UI ───────────────────────────────────────────────────────────────
function SectionTitle({ children }: { children: string }) {
    return (
        <div style={{ marginBottom: 24, marginTop: 72 }}>
            <p style={{ fontSize: 11, letterSpacing: 1.2, color: C.purple, fontWeight: 500, marginBottom: 6, textTransform: "uppercase" }}>
                colors.ts
            </p>
            <h2 style={{ fontSize: 24, fontWeight: 500, color: C.tx, margin: 0 }}>{children}</h2>
            <div style={{ height: 1, background: `linear-gradient(90deg, ${C.purple}55, transparent)`, marginTop: 10 }} />
        </div>
    )
}

function Sub({ children }: { children: string }) {
    return (
        <p style={{ fontSize: 12, color: C.txm, marginBottom: 12, marginTop: 20, fontFamily: "ui-monospace, monospace" }}>
            {children}
        </p>
    )
}

function TextSwatch({ color, label }: { color: Color; label: string }) {
    return (
        <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: "20px 16px" }}>
            <p style={{ fontSize: 36, fontWeight: 700, margin: "0 0 12px", lineHeight: 1, ...toTextCSS(color) }}>
                CatBut
            </p>
            <code style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace" }}>{label}</code>
        </div>
    )
}

function BorderSwatch({ color, label }: { color: Color; label: string }) {
    const isSolid = color.type === "hex" || color.type === "named"
    return (
        <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, padding: "16px" }}>
            <div style={{
                height: 80,
                borderWidth: 3,
                borderStyle: "solid",
                borderRadius: isSolid ? 10 : 0,
                marginBottom: 12,
                ...toBorderCSS(color),
            }} />
            <code style={{ fontSize: 11, color: C.txm, fontFamily: "ui-monospace, monospace" }}>{label}</code>
        </div>
    )
}

function Grid({ children }: { children: ReactNode }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14, marginBottom: 8 }}>
            {children}
        </div>
    )
}

function Swatch({ color, label }: { color: Color; label: string }) {
    const css = toCSS(color)
    return (
        <div style={{ background: C.bg2, border: `1px solid ${C.brd}`, borderRadius: 10, overflow: "hidden" }}>
            <div style={{ background: css, height: 110 }} />
            <div style={{ padding: "10px 12px" }}>
                <p style={{ fontSize: 12, fontWeight: 500, color: C.tx, margin: "0 0 5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {label}
                </p>
                <code style={{ fontSize: 10, color: C.txm, fontFamily: "ui-monospace, monospace", wordBreak: "break-all", lineHeight: 1.6 }}>
                    {css}
                </code>
            </div>
        </div>
    )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ColorsTestPage() {
    return (
        <div style={{ background: C.bg, minHeight: "100vh", color: C.tx, fontFamily: "system-ui, sans-serif" }}>

            {/* Header */}
            <div style={{ background: C.bg2, borderBottom: `1px solid ${C.brd}`, padding: "18px 48px", position: "sticky", top: 0, zIndex: 100 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontWeight: 500, fontSize: 16 }}>CatBut — colors.ts</span>
                    <span style={{ marginLeft: "auto", fontSize: 12, color: C.txm, fontFamily: "ui-monospace, monospace" }}>
                        hex · named · linear · radial · conic · repeating
                    </span>
                </div>
            </div>

            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 32px 120px" }}>

                {/* ══ SOLID COLORS ══════════════════════════════════════ */}
                <SectionTitle>Solid Colors</SectionTitle>

                <Sub>hex(value)</Sub>
                <Grid>
                    <Swatch color={hex("#9B6DFF")} label="hex('#9B6DFF')" />
                    <Swatch color={hex("#FF6EC7")} label="hex('#FF6EC7')" />
                    <Swatch color={hex("#4DD9AC")} label="hex('#4DD9AC')" />
                    <Swatch color={hex("#FFB347")} label="hex('#FFB347')" />
                    <Swatch color={hex("#FF4D5A")} label="hex('#FF4D5A')" />
                    <Swatch color={hex("#5AC8FF")} label="hex('#5AC8FF')" />
                </Grid>

                <Sub>named(value)</Sub>
                <Grid>
                    <Swatch color={named("rebeccapurple")} label="named('rebeccapurple')" />
                    <Swatch color={named("crimson")}       label="named('crimson')" />
                    <Swatch color={named("teal")}          label="named('teal')" />
                    <Swatch color={named("goldenrod")}     label="named('goldenrod')" />
                    <Swatch color={named("steelblue")}     label="named('steelblue')" />
                    <Swatch color={named("orchid")}        label="named('orchid')" />
                </Grid>

                {/* ══ LINEAR — DIRECTIONS ═══════════════════════════════ */}
                <SectionTitle>linearGradient — directions</SectionTitle>

                <Sub>8 directions en mots-clés</Sub>
                <Grid>
                    {(["to right", "to left", "to top", "to bottom",
                       "to top right", "to bottom right", "to top left", "to bottom left"] as const).map(dir => (
                        <Swatch key={dir}
                            color={linearGradient(dir, [C.purple, C.pink])}
                            label={`'${dir}'`}
                        />
                    ))}
                </Grid>

                <Sub>directions numériques (deg)</Sub>
                <Grid>
                    {([0, 30, 45, 90, 120, 135, 180, 270] as const).map(angle => (
                        <Swatch key={angle}
                            color={linearGradient(angle, [C.teal, C.purple])}
                            label={`${angle}deg`}
                        />
                    ))}
                </Grid>

                {/* ══ LINEAR — COLOR STOPS ══════════════════════════════ */}
                <SectionTitle>linearGradient — ColorStop patterns</SectionTitle>

                <Sub>strings simples (sans position)</Sub>
                <Grid>
                    <Swatch color={linearGradient("to right", [C.purple, C.pink])}                     label="2 stops" />
                    <Swatch color={linearGradient("to right", [C.purple, C.pink, C.teal])}             label="3 stops" />
                    <Swatch color={linearGradient("to right", [C.red, C.amber, C.teal, C.blue])}       label="4 stops" />
                    <Swatch color={linearGradient(120, [C.purple, C.pink, C.teal, C.amber, C.red])}    label="5 stops 120deg" />
                </Grid>

                <Sub>position% explicite</Sub>
                <Grid>
                    <Swatch
                        color={linearGradient("to right", [
                            { color: C.purple, position: 0  },
                            { color: C.pink,   position: 70 },
                            { color: C.teal,   position: 100 },
                        ])}
                        label="0% · 70% · 100%"
                    />
                    <Swatch
                        color={linearGradient("to right", [
                            { color: C.red,   position: 0  },
                            { color: C.amber, position: 20 },
                            { color: C.teal,  position: 80 },
                            { color: C.blue,  position: 100 },
                        ])}
                        label="0% · 20% · 80% · 100%"
                    />
                    <Swatch
                        color={linearGradient("to bottom", [
                            { color: C.red,    position: 0  },
                            { color: C.amber,  position: 33 },
                            { color: C.teal,   position: 66 },
                            { color: C.blue,   position: 100 },
                        ])}
                        label="tranches égales 33% 66%"
                    />
                    <Swatch
                        color={linearGradient(90, [
                            { color: C.purple, position: 0  },
                            { color: C.pink,   position: 15 },
                            { color: C.teal,   position: 50 },
                            { color: C.amber,  position: 85 },
                            { color: C.red,    position: 100 },
                        ])}
                        label="5 stops asymétriques"
                    />
                </Grid>

                <Sub>hard stop via positionEnd — transition nette</Sub>
                <Grid>
                    <Swatch
                        color={linearGradient("to right", [
                            { color: C.purple, position: 0,  positionEnd: 50 },
                            { color: C.pink,   position: 50 },
                        ])}
                        label="hard stop 50%"
                    />
                    <Swatch
                        color={linearGradient("to right", [
                            { color: C.teal,  position: 0,  positionEnd: 33 },
                            { color: C.amber, position: 33, positionEnd: 66 },
                            { color: C.red,   position: 66 },
                        ])}
                        label="3 bandes nettes 33% 66%"
                    />
                    <Swatch
                        color={linearGradient("to bottom", [
                            { color: "#0D0A1A", position: 0,  positionEnd: 20 },
                            { color: C.purple,  position: 20, positionEnd: 45 },
                            { color: C.pink,    position: 45, positionEnd: 55 },
                            { color: C.purple,  position: 55, positionEnd: 80 },
                            { color: "#0D0A1A", position: 80 },
                        ])}
                        label="bande néon centrée"
                    />
                    <Swatch
                        color={linearGradient("to right", [
                            { color: C.blue,   position: 0,  positionEnd: 25 },
                            { color: C.purple, position: 25, positionEnd: 50 },
                            { color: C.pink,   position: 50, positionEnd: 75 },
                            { color: C.amber,  position: 75 },
                        ])}
                        label="4 bandes nettes"
                    />
                </Grid>

                {/* ══ REPEATING LINEAR ══════════════════════════════════ */}
                <SectionTitle>linearGradient — repeating: true</SectionTitle>
                <Grid>
                    <Swatch
                        color={linearGradient(45, [
                            { color: C.purple,    position: 0,  positionEnd: 10 },
                            { color: "transparent", position: 10, positionEnd: 20 },
                        ], true)}
                        label="rayures 45° transparent"
                    />
                    <Swatch
                        color={linearGradient(45, [
                            { color: C.pink,   position: 0,  positionEnd: 12 },
                            { color: C.purple, position: 12, positionEnd: 24 },
                        ], true)}
                        label="candy stripes"
                    />
                    <Swatch
                        color={linearGradient(90, [
                            { color: C.teal,      position: 0, positionEnd: 6 },
                            { color: "transparent", position: 6, positionEnd: 12 },
                        ], true)}
                        label="barres horizontales"
                    />
                    <Swatch
                        color={linearGradient(0, [
                            { color: C.amber,     position: 0, positionEnd: 6 },
                            { color: "transparent", position: 6, positionEnd: 12 },
                        ], true)}
                        label="barres verticales"
                    />
                    <Swatch
                        color={linearGradient(135, [
                            { color: C.blue,      position: 0,  positionEnd: 8 },
                            { color: "transparent", position: 8,  positionEnd: 16 },
                        ], true)}
                        label="rayures 135°"
                    />
                    <Swatch
                        color={linearGradient(45, [
                            { color: C.teal,  position: 0,  positionEnd: 8  },
                            { color: C.amber, position: 8,  positionEnd: 16 },
                            { color: C.red,   position: 16, positionEnd: 24 },
                        ], true)}
                        label="tricolore répété"
                    />
                </Grid>

                {/* ══ RADIAL — FORMES & POSITIONS ═══════════════════════ */}
                <SectionTitle>radialGradient — formes et positions</SectionTitle>

                <Sub>circle vs ellipse</Sub>
                <Grid>
                    <Swatch color={radialGradient("circle",  "center", [C.purple, "transparent"])} label="circle at center" />
                    <Swatch color={radialGradient("ellipse", "center", [C.pink,   "transparent"])} label="ellipse at center" />
                    <Swatch color={radialGradient("circle",  "center", [C.teal, C.purple, "transparent"])} label="circle 3 stops" />
                    <Swatch color={radialGradient("ellipse", "center", [C.amber, C.red,    "transparent"])} label="ellipse 3 stops" />
                </Grid>

                <Sub>positions</Sub>
                <Grid>
                    <Swatch color={radialGradient("circle", "top left",     [C.blue,   "transparent"])} label="top left" />
                    <Swatch color={radialGradient("circle", "top right",    [C.pink,   "transparent"])} label="top right" />
                    <Swatch color={radialGradient("circle", "bottom left",  [C.teal,   "transparent"])} label="bottom left" />
                    <Swatch color={radialGradient("circle", "bottom right", [C.amber,  "transparent"])} label="bottom right" />
                    <Swatch color={radialGradient("circle", "30% 70%",      [C.purple, "transparent"])} label="30% 70%" />
                    <Swatch color={radialGradient("ellipse","80% 20%",      [C.red,    "transparent"])} label="80% 20%" />
                </Grid>

                <Sub>size keywords</Sub>
                <Grid>
                    <Swatch color={radialGradient("circle", "center",   [C.purple, "transparent"], "closest-side")}    label="closest-side" />
                    <Swatch color={radialGradient("circle", "center",   [C.pink,   "transparent"], "closest-corner")}  label="closest-corner" />
                    <Swatch color={radialGradient("circle", "center",   [C.teal,   "transparent"], "farthest-side")}   label="farthest-side" />
                    <Swatch color={radialGradient("circle", "center",   [C.amber,  "transparent"], "farthest-corner")} label="farthest-corner" />
                    <Swatch color={radialGradient("circle", "top left", [C.blue,   "transparent"], "farthest-corner")} label="top-left + farthest-corner" />
                    <Swatch color={radialGradient("ellipse","20% 80%",  [C.red,    "transparent"], "80px 40px")}        label="taille fixe 80px 40px" />
                </Grid>

                {/* ══ REPEATING RADIAL ══════════════════════════════════ */}
                <SectionTitle>radialGradient — repeating: true</SectionTitle>
                <Grid>
                    <Swatch
                        color={radialGradient("circle", "center", [
                            { color: C.purple,      position: 0,  positionEnd: 10 },
                            { color: "transparent", position: 10, positionEnd: 20 },
                        ], undefined, true)}
                        label="bullseye purple"
                    />
                    <Swatch
                        color={radialGradient("circle", "center", [
                            { color: C.pink, position: 0, positionEnd: 8 },
                            { color: C.teal, position: 8, positionEnd: 16 },
                        ], undefined, true)}
                        label="anneaux bicolores"
                    />
                    <Swatch
                        color={radialGradient("circle", "top left", [
                            { color: C.amber,       position: 0,  positionEnd: 15 },
                            { color: "transparent", position: 15, positionEnd: 30 },
                        ], "farthest-corner", true)}
                        label="bullseye coin farthest-corner"
                    />
                    <Swatch
                        color={radialGradient("ellipse", "center", [
                            { color: C.blue,   position: 0, positionEnd: 5 },
                            { color: C.purple, position: 5, positionEnd: 10 },
                        ], undefined, true)}
                        label="ellipse anneaux serrés"
                    />
                    <Swatch
                        color={radialGradient("circle", "center", [
                            { color: C.teal,  position: 0,  positionEnd: 8  },
                            { color: C.amber, position: 8,  positionEnd: 16 },
                            { color: C.red,   position: 16, positionEnd: 24 },
                        ], undefined, true)}
                        label="anneaux tricolores"
                    />
                    <Swatch
                        color={radialGradient("circle", "80% 20%", [
                            { color: C.pink,        position: 0,  positionEnd: 12 },
                            { color: "transparent", position: 12, positionEnd: 24 },
                        ], "farthest-corner", true)}
                        label="bullseye hors-centre"
                    />
                </Grid>

                {/* ══ CONIC ═════════════════════════════════════════════ */}
                <SectionTitle>conicGradient</SectionTitle>

                <Sub>sans angle (depuis 0°)</Sub>
                <Grid>
                    <Swatch color={conicGradient("center", [C.purple, C.pink, C.teal, C.purple])}                                 label="3 couleurs at center" />
                    <Swatch color={conicGradient("center", [C.red, C.amber, C.teal, C.blue, C.purple, C.pink, C.red])}            label="roue chromatique" />
                    <Swatch color={conicGradient("top left", [C.purple, C.pink, C.teal, C.purple])}                               label="at top left" />
                    <Swatch color={conicGradient("80% 20%", [C.teal, C.amber, C.red, C.teal])}                                    label="at 80% 20%" />
                </Grid>

                <Sub>avec angle de départ</Sub>
                <Grid>
                    <Swatch color={conicGradient("center", [C.purple, C.pink, C.teal, C.purple], 45)}  label="from 45deg" />
                    <Swatch color={conicGradient("center", [C.teal, C.blue, C.purple, C.teal],   90)}  label="from 90deg" />
                    <Swatch color={conicGradient("center", [C.amber, C.red, C.pink, C.amber],    180)} label="from 180deg" />
                    <Swatch color={conicGradient("center", [C.blue, C.teal, C.purple, C.blue],   270)} label="from 270deg" />
                </Grid>

                <Sub>ColorStop avec position%</Sub>
                <Grid>
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.purple, position: 0  },
                            { color: C.purple, position: 25 },
                            { color: C.pink,   position: 25 },
                            { color: C.pink,   position: 50 },
                            { color: C.teal,   position: 50 },
                            { color: C.teal,   position: 75 },
                            { color: C.amber,  position: 75 },
                            { color: C.amber,  position: 100 },
                        ])}
                        label="4 secteurs nets (hard stops)"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.purple, position: 0,  positionEnd: 30 },
                            { color: C.pink,   position: 30, positionEnd: 60 },
                            { color: C.teal,   position: 60 },
                        ])}
                        label="positionEnd 30% 60%"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.red,    position: 0  },
                            { color: C.amber,  position: 16 },
                            { color: C.teal,   position: 33 },
                            { color: C.blue,   position: 50 },
                            { color: C.purple, position: 66 },
                            { color: C.pink,   position: 83 },
                            { color: C.red,    position: 100 },
                        ])}
                        label="6 couleurs espacées uniformément"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.blue,   position: 0  },
                            { color: C.purple, position: 40 },
                            { color: C.pink,   position: 60 },
                            { color: C.blue,   position: 100 },
                        ], 45)}
                        label="from 45deg + positions 40% 60%"
                    />
                </Grid>

                {/* ══ REPEATING CONIC ═══════════════════════════════════ */}
                <SectionTitle>conicGradient — repeating: true</SectionTitle>
                <Grid>
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.purple,      position: 0,  positionEnd: 10 },
                            { color: "transparent", position: 10, positionEnd: 20 },
                        ], 0, true)}
                        label="rayons alternés"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.pink,   position: 0,  positionEnd: 12 },
                            { color: C.purple, position: 12, positionEnd: 25 },
                        ], 0, true)}
                        label="pinwheel bicolore"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.teal,  position: 0,  positionEnd: 8  },
                            { color: C.amber, position: 8,  positionEnd: 16 },
                            { color: C.red,   position: 16, positionEnd: 25 },
                        ], 0, true)}
                        label="pinwheel tricolore"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.blue,   position: 0, positionEnd: 5 },
                            { color: C.purple, position: 5, positionEnd: 10 },
                        ], 45, true)}
                        label="from 45deg, sections serrées"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.pink,        position: 0,  positionEnd: 8  },
                            { color: "transparent", position: 8,  positionEnd: 16 },
                        ], 22, true)}
                        label="from 22deg, rayons fins"
                    />
                    <Swatch
                        color={conicGradient("40% 60%", [
                            { color: C.amber,  position: 0,  positionEnd: 10 },
                            { color: C.teal,   position: 10, positionEnd: 20 },
                            { color: C.purple, position: 20, positionEnd: 33 },
                        ], 0, true)}
                        label="at 40% 60%, tricolore"
                    />
                </Grid>

                {/* ══ PATTERNS CRÉATIFS ═════════════════════════════════ */}
                <SectionTitle>Patterns créatifs</SectionTitle>
                <Grid>
                    <Swatch
                        color={linearGradient("to bottom", ["#FF4D5A", "#FFB347", "#9B6DFF", "#0D0A1A"])}
                        label="coucher de soleil"
                    />
                    <Swatch
                        color={radialGradient("ellipse", "center", [C.pink, C.purple + "55", "#0D0A1A"], "farthest-corner")}
                        label="lueur néon"
                    />
                    <Swatch
                        color={conicGradient("center", ["red", "yellow", "lime", "cyan", "blue", "magenta", "red"])}
                        label="roue RVB"
                    />
                    <Swatch
                        color={linearGradient(45, [
                            { color: C.purple,      position: 0,  positionEnd: 25 },
                            { color: "transparent", position: 25, positionEnd: 50 },
                            { color: C.pink,        position: 50, positionEnd: 75 },
                            { color: "transparent", position: 75 },
                        ], true)}
                        label="grille diagonale croisée"
                    />
                    <Swatch
                        color={radialGradient("circle", "center", [
                            { color: C.amber,       position: 0,  positionEnd: 15 },
                            { color: "transparent", position: 15, positionEnd: 30 },
                        ], undefined, true)}
                        label="cible (bullseye)"
                    />
                    <Swatch
                        color={conicGradient("center", [
                            { color: C.teal,        position: 0, positionEnd: 5  },
                            { color: "transparent", position: 5, positionEnd: 10 },
                        ], 0, true)}
                        label="radar / sonar"
                    />
                    <Swatch
                        color={linearGradient("to bottom right", [C.purple, C.pink])}
                        label="dégradé diagonal simple"
                    />
                    <Swatch
                        color={radialGradient("circle", "center", [
                            { color: C.blue,   position: 0  },
                            { color: C.purple, position: 40 },
                            { color: "#0D0A1A", position: 100 },
                        ], "farthest-corner")}
                        label="point lumineux"
                    />
                    <Swatch
                        color={linearGradient(135, [
                            { color: C.purple, position: 0,  positionEnd: 10 },
                            { color: C.pink,   position: 10, positionEnd: 20 },
                            { color: C.teal,   position: 20, positionEnd: 30 },
                        ], true)}
                        label="arc-en-ciel en bandes"
                    />
                </Grid>

                {/* ══ TO TEXT CSS ══════════════════════════════════════ */}
                <SectionTitle>toTextCSS — couleur de texte</SectionTitle>

                <Sub>solid (hex / named) → color</Sub>
                <Grid>
                    <TextSwatch color={hex("#9B6DFF")}          label="hex('#9B6DFF')" />
                    <TextSwatch color={hex("#FF6EC7")}          label="hex('#FF6EC7')" />
                    <TextSwatch color={named("rebeccapurple")}  label="named('rebeccapurple')" />
                    <TextSwatch color={named("crimson")}        label="named('crimson')" />
                </Grid>

                <Sub>gradient → background-clip: text</Sub>
                <Grid>
                    <TextSwatch
                        color={linearGradient("to right", [C.purple, C.pink])}
                        label="linear to right"
                    />
                    <TextSwatch
                        color={linearGradient("to right", [C.teal, C.blue, C.purple])}
                        label="linear 3 stops"
                    />
                    <TextSwatch
                        color={linearGradient(45, [C.amber, C.red, C.pink])}
                        label="linear 45deg"
                    />
                    <TextSwatch
                        color={radialGradient("circle", "center", [C.pink, C.purple])}
                        label="radial circle center"
                    />
                    <TextSwatch
                        color={radialGradient("ellipse", "left", [C.teal, C.blue])}
                        label="radial ellipse left"
                    />
                    <TextSwatch
                        color={conicGradient("center", [C.purple, C.pink, C.teal, C.purple])}
                        label="conic at center"
                    />
                    <TextSwatch
                        color={linearGradient("to right", [C.red, C.amber, C.teal, C.blue, C.purple])}
                        label="arc-en-ciel"
                    />
                    <TextSwatch
                        color={linearGradient(135, [
                            { color: C.purple, position: 0,  positionEnd: 10 },
                            { color: C.pink,   position: 10, positionEnd: 20 },
                            { color: C.teal,   position: 20, positionEnd: 30 },
                        ], true)}
                        label="repeating 135deg"
                    />
                </Grid>

                {/* ══ TO BORDER CSS ═════════════════════════════════════ */}
                <SectionTitle>toBorderCSS — couleur de bordure</SectionTitle>

                <Sub>solid (hex / named) → borderColor (border-radius OK)</Sub>
                <Grid>
                    <BorderSwatch color={hex("#9B6DFF")}         label="hex('#9B6DFF')" />
                    <BorderSwatch color={hex("#FF6EC7")}         label="hex('#FF6EC7')" />
                    <BorderSwatch color={named("rebeccapurple")} label="named('rebeccapurple')" />
                    <BorderSwatch color={named("crimson")}       label="named('crimson')" />
                </Grid>

                <Sub>gradient → border-image (border-radius ignoré)</Sub>
                <Grid>
                    <BorderSwatch
                        color={linearGradient("to right", [C.purple, C.pink])}
                        label="linear to right"
                    />
                    <BorderSwatch
                        color={linearGradient(45, [C.teal, C.blue, C.purple])}
                        label="linear 45deg"
                    />
                    <BorderSwatch
                        color={linearGradient("to right", [C.red, C.amber, C.teal, C.blue, C.purple])}
                        label="arc-en-ciel"
                    />
                    <BorderSwatch
                        color={radialGradient("circle", "center", [C.pink, C.purple])}
                        label="radial circle"
                    />
                    <BorderSwatch
                        color={conicGradient("center", [C.purple, C.pink, C.teal, C.amber, C.purple])}
                        label="conic roue"
                    />
                    <BorderSwatch
                        color={linearGradient(45, [
                            { color: C.purple, position: 0,  positionEnd: 10 },
                            { color: C.pink,   position: 10, positionEnd: 20 },
                        ], true)}
                        label="repeating stripes"
                    />
                </Grid>

                {/* Footer */}
                <div style={{ marginTop: 100, textAlign: "center", paddingBottom: 32 }}>
                    <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${C.brd}, transparent)`, marginBottom: 28 }} />
                    <p style={{ fontSize: 12, color: C.txm }}>
                        CatBut · colors.ts · hex · named · linearGradient · radialGradient · conicGradient · repeating
                    </p>
                </div>

            </div>
        </div>
    )
}
