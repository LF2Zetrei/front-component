'use client'
import { CodeBlock } from "@/components/cards/CodeBlock"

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

const JSON_EXAMPLE = `{
  "name": "!duel",
  "cooldown": 30,
  "requiredPrivilege": "viewer",
  "precheckHandler": "hasPoints",
  "successHandler": "transferPoints",
  "failHandler": "deductPoints"
}`

const TS_EXAMPLE = `export type CommandHandler = {
  name: string
  cooldown: number
  requiredPrivilege: 'viewer' | 'mod' | 'admin'
  handler: (ctx: CommandContext) => Promise<void>
}`

const BASH_EXAMPLE = `# Install dependencies and start dev server
npm install
npm run dev

# Run type check
npx tsc --noEmit`

export default function CodeBlockTestPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>CodeBlock</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/cards/CodeBlock.tsx</p>
      <p style={{ color: C.txm, marginTop: 4, fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>
        Note: always-dark background regardless of active theme (by design)
      </p>

      <SectionTitle file="language">With language label</SectionTitle>
      <Sub>language prop shows a label in the header bar</Sub>
      <CodeBlock code={JSON_EXAMPLE} language="json" />

      <SectionTitle file="typescript">TypeScript</SectionTitle>
      <Sub>Different content type — same always-dark render</Sub>
      <CodeBlock code={TS_EXAMPLE} language="typescript" />

      <SectionTitle file="bash">Bash</SectionTitle>
      <Sub>Multi-line shell commands</Sub>
      <CodeBlock code={BASH_EXAMPLE} language="bash" />

      <SectionTitle file="copyable">copyable prop</SectionTitle>
      <Sub>copyable=true (default) / copyable=false</Sub>
      <CodeBlock code={`const greeting = "Hello, world!"`} language="javascript" copyable={true} />
      <div style={{ marginTop: 16 }}>
        <Sub>copyable=false — no copy button, no header bar (if no language either)</Sub>
        <CodeBlock code={`const greeting = "Hello, world!"`} copyable={false} />
      </div>

      <SectionTitle file="no-label">No language, no copy</SectionTitle>
      <Sub>Neither language nor copyable=true — just a code pre block</Sub>
      <CodeBlock code={`SELECT * FROM commands WHERE enabled = true ORDER BY uses DESC LIMIT 10`} copyable={false} />

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Inline docs — command configuration reference</Sub>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <p style={{ fontSize: 13, color: C.tx, marginBottom: 8 }}>
            Command configuration object — paste into your bot config file:
          </p>
          <CodeBlock code={JSON_EXAMPLE} language="json" />
        </div>
      </div>
      </div>
    </main>
  )
}
