# Navigation, tableaux et onglets

Cette page documente quatre composants du design system : `NavBar` (barres de navigation horizontales/verticales et sidebars), `Table` (tableau composable), `Tabs` (onglets) et `Skeleton` (placeholder de chargement). Tous sont des Client Components (`"use client"`) et s'appuient sur le `ThemeContext` du projet (`useTheme()`) pour leurs couleurs — ils doivent donc être rendus à l'intérieur du `ThemeProvider` de l'application.

---

## NavBar

Barre de navigation composable (topbar horizontale ou sidebar verticale), construite autour de sous-composants attachés : `NavBar.Brand`, `NavBar.Group`, `NavBar.Spacer` et `NavBar.Separator`. La direction (`horizontal` / `vertical`) est propagée aux sous-composants via un React Context interne (`NavBarDirectionContext`), ce qui permet à `NavBar.Group` et `NavBar.Separator` d'adapter automatiquement leur orientation sans prop supplémentaire.

Import :

```tsx
import { NavBar } from "@/components/navBars/NavBar"
```

### Props — `NavBar`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Non | — | Contenu de la barre (Brand, Group, Spacer, Separator, ou tout élément libre). |
| `direction` | `'horizontal' \| 'vertical'` | Non | `'horizontal'` | Sens d'affichage : topbar (`row`) ou sidebar (`column`). Propagé aux sous-composants via contexte. |
| `background` | `Color` (`SolidColor \| GradientColor`, voir `@/lib/colors`) | Non | `theme.surfaceAlt` | Couleur de fond personnalisée. |
| `bordered` | `boolean` | Non | `true` | Affiche une bordure du côté "fermeture" de la barre (bas en horizontal, droite en vertical). |
| `padding` | `number \| string` | Non | `'14px 24px'` (horizontal) ou `'20px 14px'` (vertical) | Padding CSS de la barre. |
| `gap` | `number` | Non | `8` | Espacement entre les enfants directs. |
| `className` | `string` | Non | — | Classe CSS additionnelle. |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels, fusionnés en dernier (priorité maximale). |

### Sous-composants

| Composant | Props | Description |
|---|---|---|
| `NavBar.Brand` | `children`, `className`, `style` | Zone logo/nom, `flexShrink: 0` garanti (ne se compresse jamais). |
| `NavBar.Group` | `children`, `gap` (défaut `4`), `className`, `style` | Regroupe des éléments (liens, boutons…) ; orientation héritée du contexte `direction`. |
| `NavBar.Spacer` | *(aucune prop)* | `<div style={{ flex: 1 }} />` — pousse les éléments suivants vers l'extrémité opposée. |
| `NavBar.Separator` | `className` | Trait fin perpendiculaire au flux (vertical en horizontal, horizontal en vertical). |

### Exemple d'usage

```tsx
import { NavBar } from "@/components/navBars/NavBar"
import { Button } from "@/components/buttons/Button"
import { Badge } from "@/components/badges/Badges"

export function Header() {
  return (
    <NavBar gap={12} style={{ position: "sticky", top: 0, zIndex: 100 }}>
      <NavBar.Brand>
        <span style={{ fontWeight: 600 }}>Acme</span>
      </NavBar.Brand>

      <NavBar.Separator />

      <NavBar.Group gap={4}>
        <Button variant="ghost" size="sm">Dashboard</Button>
        <Button variant="ghost" size="sm">Projets</Button>
      </NavBar.Group>

      <NavBar.Spacer />

      <NavBar.Group gap={8}>
        <Badge variant="success" size="sm" dot>v1.0</Badge>
        <Button variant="secondary" size="sm" icon="User">Profil</Button>
      </NavBar.Group>
    </NavBar>
  )
}
```

Exemple sidebar (mode `vertical`) :

```tsx
<NavBar direction="vertical" style={{ width: 200 }}>
  <NavBar.Brand>App</NavBar.Brand>
  <NavBar.Group gap={2}>
    <SideLink icon="⊞" active>Dashboard</SideLink>
    <SideLink icon="📁">Projets</SideLink>
  </NavBar.Group>
  <NavBar.Spacer />
  <NavBar.Separator />
  <SideLink icon="⚙️">Paramètres</SideLink>
</NavBar>
```

> ⚠️ `NavBar` (et tous ses sous-composants qui lisent le thème : `Separator`) dépendent de `useTheme()` (`@/context/ThemeContext`). Le composant doit impérativement être monté sous un `ThemeProvider`, sinon le hook lèvera une erreur (ou retournera `undefined`) au rendu.
>
> ⚠️ `NavBar.Group` et `NavBar.Separator` lisent `NavBarDirectionContext` : ce contexte n'est fourni que par `NavBar` elle-même — les utiliser hors d'un `NavBar` parent revient à retomber sur la valeur par défaut `'horizontal'`.

---

## Table

Tableau composable basé sur des sous-composants (`Table.Head`, `Table.Body`, `Table.Row`, `Table.Cell`, `Table.HeaderCell`) plutôt que sur une prop générique `data`/`columns`. Ce choix est volontaire : il permet de mélanger librement texte, code monospace, `Badge`, `Toggle`, etc. dans une même ligne, ce qu'un format de données typé rendrait pénible à exprimer.

Import :

```tsx
import { Table } from "@/components/Tabs/Table"
```

### Props — `Table`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Non | — | Doit contenir `Table.Head` et `Table.Body`. |
| `className` | `string` | Non | — | Classe CSS additionnelle sur le conteneur externe. |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels sur le conteneur externe (fond, bordure, radius). |

### Sous-composants

| Composant | Props | Description |
|---|---|---|
| `Table.Head` | `children` | Rend `<thead><tr>...</tr></thead>`, avec bordure inférieure. Enfants attendus : `Table.HeaderCell`. |
| `Table.HeaderCell` | `children`, `width?: number \| string`, `align?: 'left' \| 'right' \| 'center'` (défaut `'left'`) | Cellule d'en-tête (`<th>`), texte en majuscules, taille réduite. |
| `Table.Body` | `children` | Rend `<tbody>`. Enfants attendus : `Table.Row`. |
| `Table.Row` | `children`, `onClick?: () => void` | Rend `<tr>`. Si `onClick` est fourni, curseur `pointer` et hover activé via la classe CSS `catbut-table-row`. |
| `Table.Cell` | `children`, `align?: 'left' \| 'right' \| 'center'` (défaut `'left'`) | Cellule de données (`<td>`). |

### Exemple d'usage

```tsx
import { Table } from "@/components/Tabs/Table"
import { Badge } from "@/components/badges/Badges"

const COMMANDS = [
  { name: "!roll", cooldown: "5s", uses: 1204, enabled: true },
  { name: "!duel", cooldown: "30s", uses: 892, enabled: true },
]

export function CommandsTable() {
  return (
    <Table>
      <Table.Head>
        <Table.HeaderCell>Command</Table.HeaderCell>
        <Table.HeaderCell>Cooldown</Table.HeaderCell>
        <Table.HeaderCell align="right">Uses</Table.HeaderCell>
        <Table.HeaderCell align="right">Status</Table.HeaderCell>
      </Table.Head>
      <Table.Body>
        {COMMANDS.map((cmd) => (
          <Table.Row key={cmd.name} onClick={() => console.log(cmd.name)}>
            <Table.Cell>
              <code>{cmd.name}</code>
            </Table.Cell>
            <Table.Cell>{cmd.cooldown}</Table.Cell>
            <Table.Cell align="right">{cmd.uses.toLocaleString()}</Table.Cell>
            <Table.Cell align="right">
              <Badge variant={cmd.enabled ? "success" : "default"} size="sm">
                {cmd.enabled ? "enabled" : "disabled"}
              </Badge>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  )
}
```

> ⚠️ `Table` n'accepte pas de prop `data`/`columns` : il n'y a pas de format de données imposé, mais en contrepartie **la structure JSX doit être respectée** (`Table` > `Table.Head`/`Table.Body` > `Table.Row` > `Table.Cell`/`Table.HeaderCell`), sinon le rendu HTML (`<table>/<thead>/<tbody>/<tr>/<td>`) sera invalide.
>
> ⚠️ Dépend de `useTheme()` — nécessite un `ThemeProvider` englobant.

---

## Tabs

Composant d'onglets piloté par une liste d'items (`items: TabItem[]`), chaque item portant sa propre valeur, son libellé et son contenu. Non contrôlé par défaut (`defaultValue`), mais contrôlable via `value` + `onChange` — la même convention que `Dropdown`/`Modal` dans ce design system.

Import :

```tsx
import { Tabs, TabItem } from "@/components/Tabs/Tabs"
```

### Props — `Tabs`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `items` | `TabItem[]` (`{ value: string; label: ReactNode; content: ReactNode; disabled?: boolean }`) | Oui | — | Liste des onglets à afficher, dans l'ordre. |
| `defaultValue` | `string` | Non | `items[0]?.value` | Valeur active initiale en mode non contrôlé. |
| `value` | `string` | Non | — | Valeur active en mode contrôlé. Si défini, `Tabs` devient contrôlé et `onChange` doit être fourni pour changer d'onglet. |
| `onChange` | `(value: string) => void` | Non | — | Appelé au clic sur un onglet non désactivé (mode contrôlé et non contrôlé). |
| `className` | `string` | Non | — | Classe CSS additionnelle sur le conteneur racine. |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels sur le conteneur racine. |

### Exemple d'usage

```tsx
import { useState } from "react"
import { Tabs, TabItem } from "@/components/Tabs/Tabs"

const items: TabItem[] = [
  { value: "overview", label: "Aperçu", content: <p>Contenu de l'aperçu.</p> },
  { value: "settings", label: "Paramètres", content: <p>Contenu des paramètres.</p> },
  { value: "advanced", label: "Avancé", content: <p>Options avancées.</p>, disabled: true },
]

// Non contrôlé
export function SimpleTabs() {
  return <Tabs items={items} defaultValue="overview" />
}

// Contrôlé
export function ControlledTabs() {
  const [tab, setTab] = useState("overview")
  return <Tabs items={items} value={tab} onChange={setTab} />
}
```

> ⚠️ En mode contrôlé (`value` fourni), c'est à l'appelant de mettre à jour l'état via `onChange` — sans cela, le clic sur un onglet ne changera pas visuellement l'onglet actif.
>
> ⚠️ Dépend de `useTheme()` — nécessite un `ThemeProvider` englobant.

---

## Skeleton

Placeholder visuel affiché pendant le chargement de données, à la place du contenu final (texte, image, carte…). Ne gère aucune logique de chargement lui-même : c'est à l'appelant de l'afficher conditionnellement (ex. `isLoading ? <Skeleton /> : <RealContent />`).

Import :

```tsx
import { Skeleton } from "@/components/Skeleton"
```

### Props — `Skeleton`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `width` | `number \| string` | Non | `'100%'` | Largeur (px si nombre, ou toute valeur CSS type `'60%'`). |
| `height` | `number \| string` | Non | `16` | Hauteur (px si nombre, ou toute valeur CSS). |
| `shape` | `'text' \| 'rect' \| 'circle'` | Non | `'text'` | `'text'` : radius léger (4px) pour une ligne de texte. `'rect'` : radius 10px. `'circle'` : radius 50% (idéal pour préfigurer un avatar). |
| `className` | `string` | Non | — | Classe CSS additionnelle (ajoutée à `catbut-skeleton`). |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels. |

### Exemple d'usage

```tsx
import { Skeleton } from "@/components/Skeleton"

export function UserCardSkeleton() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <Skeleton shape="circle" width={46} height={46} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <Skeleton width="45%" height={14} />
        <Skeleton width="25%" height={12} />
      </div>
    </div>
  )
}

// Usage conditionnel typique
export function UserCard({ user, isLoading }: { user?: User; isLoading: boolean }) {
  if (isLoading) return <UserCardSkeleton />
  return <div>{user?.name}</div>
}
```

> ⚠️ `Skeleton` est un pur composant visuel : il n'affiche pas automatiquement/masque le vrai contenu selon un état de chargement — l'alternance skeleton/contenu réel doit être gérée par le composant parent.
>
> ⚠️ Dépend de `useTheme()` (`theme.components.skeleton.textMuted`, une `SolidColor`) — nécessite un `ThemeProvider` englobant.
