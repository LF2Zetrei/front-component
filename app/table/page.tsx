'use client'
import { Table } from "@/components/Tabs/Table"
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

const USERS = [
  { id: 1, name: "ZeldaStreamer", role: "Admin",    status: "active",   commands: 48 },
  { id: 2, name: "PurpleNova",    role: "Mod",      status: "active",   commands: 12 },
  { id: 3, name: "GhostRunner",   role: "Viewer",   status: "inactive", commands: 0  },
  { id: 4, name: "NeonWitch",     role: "Mod",      status: "active",   commands: 27 },
]

const COMMANDS = [
  { name: "!roll",   cooldown: "5s",  uses: 1204, enabled: true  },
  { name: "!duel",   cooldown: "30s", uses: 892,  enabled: true  },
  { name: "!quote",  cooldown: "0s",  uses: 340,  enabled: false },
]

export default function TableTestPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 48px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, color: C.tx, margin: 0 }}>Table</h1>
      <p style={{ color: C.txm, marginTop: 8, fontSize: 14 }}>components/Tabs/Table.tsx</p>

      <SectionTitle file="basic">Static rows (no onClick)</SectionTitle>
      <Sub>Read-only table — no hover cursor</Sub>
      <Table>
        <Table.Head>
          <Table.HeaderCell>Command</Table.HeaderCell>
          <Table.HeaderCell>Cooldown</Table.HeaderCell>
          <Table.HeaderCell align="right">Uses</Table.HeaderCell>
          <Table.HeaderCell align="right">Status</Table.HeaderCell>
        </Table.Head>
        <Table.Body>
          {COMMANDS.map((cmd) => (
            <Table.Row key={cmd.name}>
              <Table.Cell><code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>{cmd.name}</code></Table.Cell>
              <Table.Cell>{cmd.cooldown}</Table.Cell>
              <Table.Cell align="right">{cmd.uses.toLocaleString()}</Table.Cell>
              <Table.Cell align="right">
                <Badge variant={cmd.enabled ? 'success' : 'default'} size="sm">
                  {cmd.enabled ? 'enabled' : 'disabled'}
                </Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>

      <SectionTitle file="clickable">Clickable rows (onClick)</SectionTitle>
      <Sub>onClick → pointer cursor + hover highlight via catbut-table-row CSS class</Sub>
      <Table>
        <Table.Head>
          <Table.HeaderCell>User</Table.HeaderCell>
          <Table.HeaderCell>Role</Table.HeaderCell>
          <Table.HeaderCell align="right">Commands</Table.HeaderCell>
          <Table.HeaderCell align="right">Status</Table.HeaderCell>
        </Table.Head>
        <Table.Body>
          {USERS.map((user) => (
            <Table.Row key={user.id} onClick={() => alert(`Selected: ${user.name}`)}>
              <Table.Cell>{user.name}</Table.Cell>
              <Table.Cell>
                <Badge variant={user.role === 'Admin' ? 'danger' : user.role === 'Mod' ? 'primary' : 'default'} size="sm">
                  {user.role}
                </Badge>
              </Table.Cell>
              <Table.Cell align="right">{user.commands}</Table.Cell>
              <Table.Cell align="right">
                <Badge variant={user.status === 'active' ? 'success' : 'default'} size="sm">
                  {user.status}
                </Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>

      <SectionTitle file="real-world">Real-world usage</SectionTitle>
      <Sub>Mixed content — text, monospace, badge in the same row</Sub>
      <Table style={{ marginTop: 8 }}>
        <Table.Head>
          <Table.HeaderCell>Handler</Table.HeaderCell>
          <Table.HeaderCell>Privilege</Table.HeaderCell>
          <Table.HeaderCell align="right">Duration</Table.HeaderCell>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell><code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>onChallenge</code></Table.Cell>
            <Table.Cell><Badge variant="warning" size="sm">mod</Badge></Table.Cell>
            <Table.Cell align="right">30 min</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell><code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>onTimeout</code></Table.Cell>
            <Table.Cell><Badge variant="danger" size="sm">admin</Badge></Table.Cell>
            <Table.Cell align="right">permanent</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      </div>
    </main>
  )
}
