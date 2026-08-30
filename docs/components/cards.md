# Cartes

Cette famille regroupe les composants de présentation de contenu situés dans `components/cards/` : conteneurs génériques (`Card`), affichage de code (`CodeBlock`), états vides (`EmptyState`), listes clé/valeur (`KeyValueList`), indicateurs chiffrés (`Stat`) et un bloc-notes interactif à onglets (`Blockpad`). Tous consomment le thème courant via `useTheme()` (`@/context/ThemeContext`) et acceptent `className` / `style` pour une surcharge locale.

## Blockpad

Bloc-notes papier avec un recto (tâches en cours) et un verso (tâches complétées), animé par un pli de coin (`variant="triangle"`) ou un balayage `clip-path` (`variant="clip"`). L'état des tâches n'est pas géré en interne : il vient du hook `useNotepad()` (`@/hooks/useNotepad`), passé en prop `notepad`.

### Props — `BlockpadProps`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `notepad` | `UseNotepadReturn` | Oui | — | Retour du hook `useNotepad()` : tâches, `addTask`, `toggleTask`, `deleteTask`, `isFlipped`, `flip`. |
| `variant` | `'triangle' \| 'clip'` | Non | `'triangle'` | Animation de retournement : coin CSS qui se soulève, ou pli géométrique via `clip-path`. |
| `width` | `number \| string` | Non | `280` | Largeur du bloc-notes. |
| `emptyLines` | `number` | Non | `4` | Nombre de lignes vides dessinées sous les tâches en cours (effet feuille lignée). |
| `showAddInput` | `boolean` | Non | `true` | Si `false`, le champ d'ajout n'est pas rendu à l'intérieur de la page recto (voir ⚠️ ci-dessous). |
| `className` | `string` | Non | — | Classe CSS sur le conteneur racine. |
| `style` | `CSSProperties` | Non | — | Styles inline sur le conteneur racine. |

### Sous-composant exporté — `BlockpadAddInput`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `onAdd` | `(label: string) => void` | Oui | — | Appelé avec le libellé saisi (typiquement `notepad.addTask`). |
| `className` | `string` | Non | — | Classe CSS. |
| `style` | `CSSProperties` | Non | — | Styles inline. |

`BlockpadAddInput` est exporté séparément pour être placé ailleurs dans la page (barre d'outils, en-tête…) plutôt que dans le pad lui-même.

### Exemple

```tsx
import { Blockpad } from "@/components/cards/Blockpad"
import { useNotepad } from "@/hooks/useNotepad"

export function TodoWidget() {
  const notepad = useNotepad([
    { id: "1", label: "Préparer le stream", completed: false, createdAt: new Date() },
  ])

  return (
    <Blockpad
      notepad={notepad}
      variant="clip"
      width={300}
      emptyLines={3}
    />
  )
}
```

⚠️ Le composant `Blockpad` rend **toujours** un `<BlockpadAddInput>` juste au-dessus du pad, indépendamment de la valeur de `showAddInput` (voir `Blockpad` dans `Blockpad.tsx`, ligne `<BlockpadAddInput onAdd={notepad.addTask}/>` avant le conteneur du pad). La prop `showAddInput` ne contrôle que le champ interne à la page recto (`PageContent`) — avec `showAddInput={true}` (défaut) vous obtenez donc **deux** champs d'ajout à l'écran. Passez `showAddInput={false}` si vous ne voulez que le champ externe.

⚠️ Le libellé des tâches utilise la police `'Caveat', cursive` (police manuscrite) — assurez-vous qu'elle est chargée globalement (Google Fonts ou équivalent), sinon un fallback système s'affiche.

## Card

Conteneur générique à 4 variantes visuelles, avec zones `header`/`footer` optionnelles. Se rend en `<a>` si `href` est fourni, sinon en `<div>` ; devient cliquable (curseur `pointer`) dès qu'un `onClick` ou un `href` est présent.

### Props — `CardProps`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Non | — | Contenu principal de la carte. |
| `variant` | `'default' \| 'elevated' \| 'outlined' \| 'ghost'` | Non | `'default'` | `default` : fond + bordure fine. `elevated` : fond + ombre portée, sans bordure. `outlined` : transparent + bordure colorée (couleur primaire). `ghost` : transparent, sans bordure. |
| `header` | `ReactNode` | Non | — | Bloc affiché avant `children`. |
| `footer` | `ReactNode` | Non | — | Bloc affiché après `children`. |
| `padding` | `number \| string` | Non | `20` | Padding interne (px si nombre, sinon valeur CSS libre, ex. `"24px 48px"`). |
| `radius` | `number \| string` | Non | `12` | Rayon des coins (px si nombre, sinon valeur CSS libre, ex. `"50%"`). |
| `href` | `string` | Non | — | Si fourni, la carte est rendue en `<a href=...>`. |
| `target` | `string` | Non | — | Attribut `target` de l'ancre (utile avec `href`). |
| `rel` | `string` | Non | — | Attribut `rel` de l'ancre. |
| `className` | `string` | Non | — | Classe CSS additionnelle (ajoutée à `catbut-card` / `catbut-card-clickable`). |
| `style` | `CSSProperties` | Non | — | Styles inline, fusionnés en dernier (override total). |
| `...rest` | `HTMLAttributes<HTMLElement>` | Non | — | Tout autre attribut HTML standard, dont `onClick`. |

### Exemple

```tsx
import { Card } from "@/components/cards/Card"
import { Button } from "@/components/buttons/Button"

export function StreamerCard() {
  return (
    <Card
      variant="elevated"
      header={<span style={{ fontWeight: 500 }}>PixelStream</span>}
      footer={<Button variant="primary" size="sm">Suivre</Button>}
      onClick={() => console.log("carte cliquée")}
    >
      <p>Speedrun Hollow Knight % any — !duel ouvert</p>
    </Card>
  )
}
```

⚠️ `Card` accepte tous les `HTMLAttributes<HTMLElement>` via `...rest` (donc `onClick`, `onMouseEnter`, `aria-*`, etc.), mais ceux-ci sont posés sur un `<a>` ou un `<div>` selon la présence de `href` — attention aux attributs valides uniquement sur `<a>` (ex. `target`, `rel`) qui n'ont d'effet que si `href` est aussi défini.

## CodeBlock

Bloc d'affichage de code monospace avec en-tête optionnel (nom du langage + bouton copier).

### Props — `CodeBlockProps`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `code` | `string` | Oui | — | Contenu texte affiché dans le `<pre><code>`. |
| `language` | `string` | Non | — | Étiquette affichée dans la barre d'en-tête (ex. `"json"`, `"bash"`). N'active pas de coloration syntaxique. |
| `copyable` | `boolean` | Non | `true` | Affiche un bouton « Copier » qui copie `code` dans le presse-papiers. |
| `className` | `string` | Non | — | Classe CSS sur le conteneur. |
| `style` | `CSSProperties` | Non | — | Styles inline sur le conteneur. |

La barre d'en-tête (langage + bouton copier) n'est rendue que si `language` **ou** `copyable` est renseigné/vrai ; sans les deux, seul le `<pre>` est affiché.

### Exemple

```tsx
import { CodeBlock } from "@/components/cards/CodeBlock"

const CONFIG = `{
  "name": "!duel",
  "cooldown": 30,
  "requiredPrivilege": "viewer"
}`

export function CommandConfigDoc() {
  return <CodeBlock code={CONFIG} language="json" />
}
```

⚠️ Pas de coloration syntaxique tokenisée (pas de Shiki/Prism) : c'est un rendu monospace brut, quel que soit le `language` fourni — celui-ci ne sert qu'à afficher une étiquette texte.

⚠️ Le bouton copier utilise `navigator.clipboard.writeText`, une API navigateur qui nécessite un contexte sécurisé (HTTPS ou `localhost`) et ne fonctionne pas côté serveur (composant marqué `"use client"`).

⚠️ Le fond du bloc suit `theme.components.codeBlock.background`, indépendamment du thème clair/sombre actif de l'application (comportement volontaire, confirmé par la page de démo).

⚠️ Dépend de `Button` (`@/components/buttons/Button`) pour le bouton copier, avec les icônes `"Copy"` / `"Check"` (résolues via `@/lib/icons`).

## EmptyState

Message d'état vide centré (icône, titre, description, action), à utiliser dans une liste, un tableau ou une section sans données.

### Props — `EmptyStateProps`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `icon` | `ReactNode` | Non | — | Icône ou emoji affiché au-dessus du titre. |
| `title` | `ReactNode` | Oui | — | Message principal. |
| `description` | `ReactNode` | Non | — | Texte secondaire, limité à `max-width: 320px`. |
| `action` | `ReactNode` | Non | — | Élément d'action (généralement un `<Button>`), affiché sous la description. |
| `className` | `string` | Non | — | Classe CSS sur le conteneur. |
| `style` | `CSSProperties` | Non | — | Styles inline sur le conteneur. |

### Exemple

```tsx
import { EmptyState } from "@/components/cards/EmptyState"
import { Button } from "@/components/buttons/Button"

export function CommandsEmpty() {
  return (
    <EmptyState
      icon={<span style={{ fontSize: 40 }}>📭</span>}
      title="Aucune commande pour l'instant"
      description="Vous n'avez créé aucune commande pour ce bot. Ajoutez-en une pour commencer."
      action={<Button variant="primary">Créer une commande</Button>}
    />
  )
}
```

⚠️ `action` est un `ReactNode` libre (pas un objet `{ label, onClick }`) : c'est à l'appelant de fournir son propre bouton (ex. `<Button>`) — aucun style de bouton n'est imposé par `EmptyState`.

## KeyValueList

Liste de paires clé/valeur alignées (clé à gauche en texte atténué, valeur à droite en police monospace), rendue en `<dl>`.

### Props — `KeyValueListProps`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `items` | `KeyValueItem[]` (`{ key: ReactNode; value: ReactNode }[]`) | Oui | — | Liste des paires à afficher, dans l'ordre. |
| `className` | `string` | Non | — | Classe CSS sur le `<dl>`. |
| `style` | `CSSProperties` | Non | — | Styles inline sur le `<dl>`. |

### Exemple

```tsx
import { KeyValueList } from "@/components/cards/KeyValueList"
import { Badge } from "@/components/badges/Badges"

export function CommandParams() {
  return (
    <KeyValueList
      items={[
        { key: "name", value: "!challenge" },
        { key: "cooldown", value: "60s" },
        { key: "requiredPrivilege", value: <Badge variant="primary" size="sm">viewer</Badge> },
      ]}
    />
  )
}
```

⚠️ `key` et `value` acceptent n'importe quel `ReactNode` (texte, `Badge`, nombre formaté…) — il n'y a pas de contrainte de type sur les clés en interne (pas de garantie d'unicité), le rendu utilise l'index du tableau comme `key` React.

## Stat

Indicateur chiffré compact (icône, valeur, libellé), avec animation de comptage automatique lorsque `value` est un nombre.

### Props — `StatProps`

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `label` | `ReactNode` | Oui | — | Libellé affiché sous la valeur. |
| `value` | `number \| string` | Oui | — | `number` → animé via `CountUp` (compte de 0 jusqu'à la valeur). `string` → affiché tel quel (utile pour une valeur déjà formatée côté serveur, ex. `"12.4k"`). |
| `icon` | `ReactNode` | Non | — | Icône affichée au-dessus de la valeur. |
| `duration` | `number` | Non | `1000` | Durée de l'animation `CountUp` en ms — ignorée si `value` est une chaîne. |
| `className` | `string` | Non | — | Classe CSS sur le conteneur. |
| `style` | `CSSProperties` | Non | — | Styles inline sur le conteneur. |

### Exemple

```tsx
import { Stat } from "@/components/cards/Stat"

export function DashboardOverview() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
      <Stat label="Spectateurs en direct" value={1247} icon={<span>📺</span>} />
      <Stat label="Nouveaux abonnés" value={83} icon={<span>❤️</span>} />
      <Stat label="Durée du stream" value="3h 42m" icon={<span>⏱️</span>} />
    </div>
  )
}
```

⚠️ Dépend de `CountUp` (`@/components/animations/CountUp`, `direction="up"`) pour l'animation des valeurs numériques — `duration` n'a aucun effet quand `value` est une chaîne de caractères, puisqu'aucune animation n'est déclenchée dans ce cas.
