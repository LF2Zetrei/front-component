// components/ui/Table.tsx
"use client"
import { CSSProperties, ReactNode } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toBorderCSS, toTextCSS } from "@/lib/colors"

export type TableProps = {
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

// Table est composable (Table.Head, Table.Row, Table.Cell) plutôt que
// piloté par une prop `data`/`columns` générique : les lignes du
// dashboard CatBut mélangent du texte, du code monospace, des Badge
// et des Toggle sur une même ligne — un format de données typé
// rendrait ça pénible à exprimer, alors que JSX composable le permet
// nativement, comme NavBar et Dropdown avant lui.
export const Table = ({ children, className, style }: TableProps) => {
  const { theme } = useTheme()
  return (
    <div
      className={className}
      style={{
        background: toCSS(theme.components.table.surface),
        ...toBorderCSS(theme.components.table.border),
        borderWidth: 1,
        borderStyle: 'solid',
        borderRadius: 12,
        overflow: 'hidden',
        ...style,
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>{children}</table>
    </div>
  )
}

export type TableHeadProps = { children?: ReactNode }
Table.Head = function TableHead({ children }: TableHeadProps) {
  const { theme } = useTheme()
  return (
    <thead>
      <tr style={{ borderBottom: `1px solid ${toCSS(theme.components.table.border)}` }}>{children}</tr>
    </thead>
  )
}

export type TableHeaderCellProps = { children?: ReactNode; width?: number | string; align?: 'left' | 'right' | 'center' }
Table.HeaderCell = function TableHeaderCell({ children, width, align = 'left' }: TableHeaderCellProps) {
  const { theme } = useTheme()
  return (
    <th
      style={{
        width,
        textAlign: align,
        padding: '10px 16px',
        fontSize: 11,
        fontWeight: 500,
        textTransform: 'uppercase',
        letterSpacing: 0.4,
        ...toTextCSS(theme.components.table.textMuted),
      }}
    >
      {children}
    </th>
  )
}

export type TableBodyProps = { children?: ReactNode }
Table.Body = function TableBody({ children }: TableBodyProps) {
  return <tbody>{children}</tbody>
}

export type TableRowProps = { children?: ReactNode; onClick?: () => void }
Table.Row = function TableRow({ children, onClick }: TableRowProps) {
  const { theme } = useTheme()
  return (
    <tr
      onClick={onClick}
      style={{
        borderBottom: `1px solid ${toCSS(theme.components.table.border)}`,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'background 0.1s ease',
      }}
      className="catbut-table-row"
    >
      {children}
    </tr>
  )
}

export type TableCellProps = { children?: ReactNode; align?: 'left' | 'right' | 'center' }
Table.Cell = function TableCell({ children, align = 'left' }: TableCellProps) {
  const { theme } = useTheme()
  return (
    <td style={{ padding: '12px 16px', textAlign: align, fontSize: 13, ...toTextCSS(theme.components.table.text) }}>
      {children}
    </td>
  )
}