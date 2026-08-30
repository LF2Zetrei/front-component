# Boutons, badges et tooltips

Cette page documente la famille de composants d'interaction de base de CatBut : boutons, cases à cocher, interrupteurs, menus déroulants/accordéons, badges et tooltips. Tous ces composants sont des Client Components (`"use client"`) et lisent le thème actif via `useTheme()` (`@/context/ThemeContext`) — ils doivent donc être rendus sous un `<ThemeProvider>`.

---

## Button

Bouton polyvalent (`components/buttons/Button.tsx`). Se rend en `<button>` par défaut, ou en `<a>` dès qu'une prop `href` est fournie (lien stylé comme un bouton). Gère 7 variantes visuelles, 4 tailles, une icône Lucide optionnelle et un état de chargement intégré.

**Import** : export nommé.

```tsx
import { Button } from "@/components/buttons/Button"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Non | — | Contenu du bouton |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'outline' \| 'danger' \| 'icon' \| 'glass'` | Non | `'primary'` | Style visuel. `'icon'` rend un bouton circulaire (sans texte). `'glass'` est pensé pour flotter sur un fond coloré custom, pas pour s'adapter au thème dark/light |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | Non | `'md'` | Taille (padding/police, ou diamètre en variant `'icon'`) |
| `icon` | `IconName` | Non | — | Nom d'une icône `lucide-react` (via `@/lib/icons`) |
| `iconPosition` | `'left' \| 'right'` | Non | `'left'` | Position de l'icône par rapport au texte |
| `isLoading` | `boolean` | Non | `false` | Affiche un spinner à la place du contenu et désactive le bouton |
| `disabled` | `boolean` | Non | — | Désactive le bouton (ou empêche la navigation si `href` est fourni) |
| `href` | `string` | Non | — | Si fourni, le bouton devient un `<a>` |
| `target` | `string` | Non | — | Cible du lien (si `href`) |
| `rel` | `string` | Non | — | `rel` du lien (si `href`) |
| `className` | `string` | Non | — | Classes CSS additionnelles |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels |
| `...rest` | `HTMLAttributes<HTMLElement>` | Non | — | Tout autre attribut HTML standard (`onClick`, `type`, `aria-*`, etc.) |

### Exemple

```tsx
import { Button } from "@/components/buttons/Button"

export function SaveBar() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Button variant="primary" icon="Save">
        Enregistrer
      </Button>
      <Button variant="ghost">Annuler</Button>
      <Button variant="danger" icon="Trash2" iconPosition="left">
        Supprimer
      </Button>
      <Button variant="icon" icon="Settings" size="sm" onClick={() => console.log("clic")} />
    </div>
  )
}
```

⚠️ Nécessite `"use client"` (composant client) et un `ThemeProvider` (`useTheme()`). Si `icon` référence un nom qui n'existe pas dans `lucide-react`, un fallback `HelpCircle` est utilisé silencieusement (`getIcon` dans `@/lib/icons`). La variante `'icon'` change la forme (cercle) et ignore le `children` texte.

---

## Checkbox

Case à cocher personnalisée (`components/buttons/CheckBox.tsx`, composant exporté sous le nom `Checkbox`). Composant **entièrement contrôlé** : il n'a pas d'état interne, l'état coché est toujours piloté par le parent via `checked`/`onChange`.

**Import** : export nommé, depuis le fichier `CheckBox.tsx`.

```tsx
import { Checkbox } from "@/components/buttons/CheckBox"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `checked` | `boolean` | Oui | — | État coché/décoché |
| `onChange` | `(checked: boolean) => void` | Oui | — | Appelé au changement d'état |
| `label` | `ReactNode` | Non | — | Libellé affiché à côté de la case (rien si omis) |
| `disabled` | `boolean` | Non | `false` | Désactive l'interaction |
| `className` | `string` | Non | — | Classes CSS additionnelles (sur le `<label>` racine) |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels |

### Exemple

```tsx
"use client"
import { useState } from "react"
import { Checkbox } from "@/components/buttons/CheckBox"

export function NotificationPrefs() {
  const [marketing, setMarketing] = useState(true)

  return (
    <Checkbox
      checked={marketing}
      onChange={setMarketing}
      label="Recevoir les actualités produit"
    />
  )
}
```

⚠️ Composant **contrôlé uniquement** (pas d'état interne) : il faut gérer `checked`/`onChange` dans le parent (typiquement via `useState`). Nécessite `"use client"` et dépend de `ThemeContext` (`theme.components.checkbox.*`).

---

## Toggle

Interrupteur on/off en forme de pilule (`components/buttons/Toggle.tsx`). Comme `Checkbox`, entièrement contrôlé — pas d'état interne.

**Import** : export nommé.

```tsx
import { Toggle } from "@/components/buttons/Toggle"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `checked` | `boolean` | Oui | — | État activé/désactivé |
| `onChange` | `(checked: boolean) => void` | Oui | — | Appelé au changement d'état |
| `size` | `'sm' \| 'md'` | Non | `'md'` | Taille de l'interrupteur |
| `disabled` | `boolean` | Non | `false` | Désactive l'interaction |
| `aria-label` | `string` | Non | — | Libellé d'accessibilité — recommandé car le composant n'affiche pas de texte visible |
| `className` | `string` | Non | — | Classes CSS additionnelles |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels |

### Exemple

```tsx
"use client"
import { useState } from "react"
import { Toggle } from "@/components/buttons/Toggle"

export function AutoplayRow() {
  const [enabled, setEnabled] = useState(false)

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span>Lecture automatique</span>
      <Toggle checked={enabled} onChange={setEnabled} aria-label="Lecture automatique" />
    </div>
  )
}
```

⚠️ Composant **contrôlé uniquement**. N'affichant pas de label par défaut, `aria-label` est fortement recommandé pour l'accessibilité. Nécessite `"use client"` et `ThemeContext`.

---

## Dropdown

Menu/panneau révélé au clic sur un trigger (`components/buttons/DropDown.tsx`, composant exporté sous le nom `Dropdown`). Peut fonctionner en mode **non contrôlé** (état interne) ou **contrôlé** (`open`/`onOpenChange` fournis par le parent). Base du composant `Disclosure`.

**Import** : export nommé, depuis le fichier `DropDown.tsx`.

```tsx
import { Dropdown } from "@/components/buttons/DropDown"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `trigger` | `ReactNode \| ((state: { isOpen: boolean }) => ReactNode)` | Oui | — | Élément déclencheur. Accepte aussi une render-prop pour connaître l'état d'ouverture (ex: flèche qui pivote) |
| `children` | `ReactNode` | Oui | — | Contenu révélé à l'ouverture |
| `direction` | `'down' \| 'up' \| 'left' \| 'right'` | Non | `'down'` | Direction d'ouverture du panneau |
| `background` | `Color` (`@/lib/colors`) | Non | — | Couleur de fond du panneau |
| `duration` | `number` | Non | `200` | Durée de l'animation en ms |
| `closeOnOutsideClick` | `boolean` | Non | `true` | Ferme le panneau au clic en dehors. Passer `false` si le contenu gère lui-même sa fermeture |
| `open` | `boolean` | Non | — | Contrôle externe de l'état ouvert/fermé (rend le composant contrôlé si fourni) |
| `onOpenChange` | `(open: boolean) => void` | Non | — | Callback appelé à chaque changement d'état |
| `flow` | `boolean` | Non | `false` | Si `true`, le panneau reste dans le flux du document (pousse le contenu) au lieu d'être en `position: absolute` — utilisé par `Disclosure` |
| `className` | `string` | Non | — | Classes CSS sur le wrapper |
| `triggerClassName` | `string` | Non | — | Classes CSS sur le conteneur du trigger |
| `panelClassName` | `string` | Non | — | Classes CSS sur le panneau |
| `style` | `CSSProperties` | Non | — | Styles inline sur le wrapper |

### Exemple

```tsx
import { Dropdown } from "@/components/buttons/DropDown"
import { Button } from "@/components/buttons/Button"

export function AccountMenu() {
  return (
    <Dropdown
      trigger={({ isOpen }) => (
        <Button variant="secondary" icon={isOpen ? "ChevronUp" : "ChevronDown"} iconPosition="right">
          Mon compte
        </Button>
      )}
    >
      <div style={{ minWidth: 160, padding: 6 }}>
        <button style={{ display: "block", width: "100%", textAlign: "left" }}>Profil</button>
        <button style={{ display: "block", width: "100%", textAlign: "left" }}>Déconnexion</button>
      </div>
    </Dropdown>
  )
}
```

⚠️ Gère un état interne (`useState`) qui bascule automatiquement en mode contrôlé dès que `open` est fourni. Nécessite `"use client"`. Utilise `useEffect`/`useRef` pour mesurer le contenu et animer sa hauteur/largeur — le contenu doit donc pouvoir se mesurer normalement (pas de `display: none` conditionnel côté enfant).

---

## Disclosure

Wrapper de `Dropdown` avec un trigger figé (`components/buttons/Disclosure.tsx`) : un label + une flèche qui pivote de 180° à l'ouverture. Pattern « accordéon » — pas de survol, uniquement du clic. Utilise `flow` (le panneau pousse le contenu) et `closeOnOutsideClick={false}`.

**Import** : export nommé.

```tsx
import { Disclosure } from "@/components/buttons/Disclosure"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `label` | `ReactNode` | Oui | — | Libellé affiché à côté de la flèche |
| `children` | `ReactNode` | Oui | — | Contenu révélé à l'ouverture |
| `direction` | `'down' \| 'up'` | Non | `'down'` | Sens d'ouverture du panneau |
| `background` | `Color` (`@/lib/colors`) | Non | — | Couleur de fond du panneau |
| `duration` | `number` | Non | `200` | Durée de l'animation en ms |
| `open` | `boolean` | Non | — | Contrôle externe de l'état ouvert/fermé |
| `onOpenChange` | `(open: boolean) => void` | Non | — | Callback appelé à chaque changement d'état |
| `className` | `string` | Non | — | Classes CSS additionnelles |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels |

### Exemple — accordéon (un seul élément ouvert à la fois)

```tsx
"use client"
import { useState } from "react"
import { Disclosure } from "@/components/buttons/Disclosure"

const items = [
  { id: 0, label: "Configuration du stream", content: "Résolution, bitrate, codec…" },
  { id: 1, label: "Gestion des commandes", content: "Commandes chat avec cooldown et permissions." },
]

export function SettingsAccordion() {
  const [openId, setOpenId] = useState<number | null>(null)

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
      {items.map(({ id, label, content }) => (
        <Disclosure
          key={id}
          label={label}
          open={openId === id}
          onOpenChange={(open) => setOpenId(open ? id : null)}
        >
          <p>{content}</p>
        </Disclosure>
      ))}
    </div>
  )
}
```

⚠️ Hérite du comportement de `Dropdown` (état interne basculant en mode contrôlé si `open` est fourni). Pour un pattern accordéon (un seul panneau ouvert), il faut passer `open`/`onOpenChange` explicitement pour partager l'état entre plusieurs `Disclosure`. Nécessite `"use client"` et `ThemeContext`.

---

## Badge

Étiquette de statut ou de catégorie (`components/badges/Badges.tsx`, composant exporté sous le nom `Badge`). Purement présentatif, sans état interne. Trois « apparences » visuelles distinctes en plus des variantes de couleur.

**Import** : export nommé, depuis le fichier `Badges.tsx`.

```tsx
import { Badge } from "@/components/badges/Badges"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Non | — | Contenu du badge |
| `variant` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | Non | `'default'` | Couleur sémantique (mappée sur les couleurs du thème) |
| `appearance` | `'neon' \| 'ticket' \| 'accent'` | Non | `'neon'` | Style visuel : `neon` = tube néon avec glow (statuts qui doivent « claquer », ex. en ligne/erreur) ; `ticket` = étiquette clippée à fond translucide (catégories en série) ; `accent` = barre latérale sans fond (contextes denses type tables) |
| `size` | `'sm' \| 'md'` | Non | `'md'` | Taille du badge |
| `dot` | `boolean` | Non | `false` | Affiche un point avant le texte (ex: indicateur « en ligne ») |
| `className` | `string` | Non | — | Classes CSS additionnelles |
| `style` | `CSSProperties` | Non | — | Styles inline additionnelles |

### Exemple

```tsx
import { Badge } from "@/components/badges/Badges"

export function StreamStatus() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Badge variant="danger" appearance="neon" dot>En direct</Badge>
      <Badge variant="info" appearance="ticket">FR</Badge>
      <Badge variant="warning" appearance="accent">Modéré</Badge>
    </div>
  )
}
```

⚠️ Nécessite `"use client"` et `ThemeContext`. Trois variantes croisées (`variant` × `appearance`) donnent des rendus très différents — bien choisir `appearance` selon le contexte (liste dense vs. mise en avant).

---

## Tooltip

Infobulle affichée au survol ou au focus clavier (`components/tooltips/ToolTips.tsx`, composant exporté sous le nom `Tooltip`). Gère un état interne de visibilité avec un délai d'apparition. Volontairement indépendant de `Dropdown` (déclenchement hover/focus, pas clic).

**Import** : export nommé, depuis le fichier `ToolTips.tsx`.

```tsx
import { Tooltip } from "@/components/tooltips/ToolTips"
```

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `content` | `ReactNode` | Oui | — | Contenu affiché dans l'infobulle |
| `children` | `ReactNode` | Oui | — | Élément déclencheur (survolé/focus) |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | Non | `'top'` | Position de l'infobulle par rapport au déclencheur |
| `delay` | `number` | Non | `300` | Délai en ms avant apparition (évite un flash au survol rapide) |
| `className` | `string` | Non | — | Classes CSS additionnelles |
| `style` | `CSSProperties` | Non | — | Styles inline additionnelles |

### Exemple

```tsx
import { Tooltip } from "@/components/tooltips/ToolTips"
import { Button } from "@/components/buttons/Button"

export function DeleteAction() {
  return (
    <Tooltip content="Supprimer définitivement" position="bottom" delay={200}>
      <Button variant="icon" icon="Trash2" />
    </Tooltip>
  )
}
```

⚠️ Gère un état interne (`isVisible`, via `useState`/`useRef` pour le délai) et nécessite `"use client"`. Dépend de `ThemeContext`. Le déclenchement se fait au `onMouseEnter`/`onMouseLeave` **et** `onFocus`/`onBlur` pour l'accessibilité clavier — `children` doit donc être un élément focusable (bouton, lien…) pour que le focus clavier fonctionne.
