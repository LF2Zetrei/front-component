# Composants décoratifs, layout et contexts globaux

Ce fichier regroupe des éléments hétérogènes de la librairie : les
composants décoratifs `NeonPrimitives` / `NeonSigns` (enseignes néon
animées, utilisées dans les pages de démo), les composants de layout
`Header` / `Footer`, et les trois providers de contexte globaux montés à
la racine de l'application (`ThemeProvider`, `LanguageProvider`,
`ToastProvider`) avec leurs hooks associés.

## NeonPrimitives

`components/NeonPrimitives.tsx` n'exporte pas de composant unique : c'est
la boîte à outils bas niveau utilisée par `NeonSigns` pour construire une
enseigne (câble, support, "face" du panneau ou de la flèche), ainsi que
les types partagés (`Sign`, `ChildSign`, `ResolvedSign`,
`NeonSignsProps`, `ArrowShape`, `ArrowDir`) et deux fonctions utilitaires.
Ces briques peuvent aussi être réutilisées telles quelles en dehors de
`NeonSigns` si besoin d'une composition sur mesure.

### Utilitaires

| Export | Signature | Description |
|---|---|---|
| `mulberry32` | `(seed: number) => () => number` | Générateur pseudo-aléatoire déterministe (PRNG mulberry32). Retourne une fonction qui produit un nombre entre 0 et 1 à chaque appel. Sert à figer le placement/balancement aléatoire des enseignes via une seed. |
| `rgba` | `(hex: string, a: number) => string` | Convertit une couleur hex (`#RRGGBB`) en chaîne `rgba(r,g,b,a)` avec l'opacité `a` fournie. |

### `Cable`

Segment vertical dégradé (câble suspendant l'enseigne).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `length` | `number` | Oui | — | Hauteur du câble en pixels. |

### `Bracket`

Petite pièce de fixation entre le câble et la face de l'enseigne. Ne
prend aucune prop.

### `PanelFace`

Rendu d'un panneau texte néon (rectangle bordé, glow, texte lumineux).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `text` | `string` | Non | `""` | Texte affiché dans le panneau. |
| `color` | `string` | Oui | — | Couleur du néon (contour, texte, glow). |
| `border` | `number` | Non | `3` | Épaisseur du tube néon en pixels. |
| `size` | `number` | Non | `1` | Échelle du panneau (padding, taille de police). |
| `pulse` | `boolean \| 'sign' \| 'text'` | Non | — | Anime en pulsation : `'text'`/`true` fait pulser le texte via `Pulse`. |
| `pulseScale` | `number` | Non | — | Échelle max de la pulsation (transmis à `Pulse`). |
| `pulseDuration` | `number` | Non | — | Durée d'un cycle de pulsation en ms (transmis à `Pulse`). |
| `typewriter` | `boolean` | Non | — | Affiche le texte avec l'effet machine à écrire (`TypeWriter`) au lieu du texte brut. |
| `typewriterSpeed` | `number` | Non | — | Vitesse de frappe transmise à `TypeWriter`. |
| `surface` | `string` | Non | `"rgba(13,10,26,.78)"` | Couleur de fond du panneau. |

### `ArrowFace`

Rendu d'une flèche néon en SVG : le contour de la flèche est lui-même la
forme découpée (pas une icône superposée à un panneau).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `shape` | `"straight" \| "rounded" \| "cat"` | Non | `"straight"` | Forme du contour de la flèche (`"cat"` dessine un visage de chat quand aucun texte n'est fourni). |
| `dir` | `"right" \| "left" \| "up" \| "down"` | Non | `"right"` | Orientation de la flèche (rotation du path). |
| `color` | `string` | Non | `"#FF6EC7"` | Couleur du néon (contour, glow, texte). |
| `weight` | `number` | Non | `3` | Épaisseur du tube néon en pixels. |
| `size` | `number` | Non | `1` | Échelle du SVG. |
| `text` | `string` | Non | `""` | Texte optionnel affiché dans le corps de la flèche (remplace le visage sur `shape="cat"`). |
| `surface` | `string` | Non | `"rgba(13,10,26,.82)"` | Couleur de fond de la flèche. |

### `Face`

Sélecteur qui rend soit `PanelFace` soit `ArrowFace` selon `props.type`
(`"arrow"` → `ArrowFace`, sinon → `PanelFace`), et enveloppe le résultat
dans `Pulse` si `pulse === 'sign'`. Prend les mêmes props qu'un `Sign` (+
`size`) et les redistribue vers le bon sous-composant.

```tsx
import { Face } from "@/components/NeonPrimitives"

export function Demo() {
  return <Face type="arrow" shape="cat" dir="right" color="#4DD9AC" />
}
```

## NeonSigns

`components/NeonSigns.tsx` (export par défaut) affiche une rangée
d'enseignes néon suspendues à des câbles, qui se balancent en continu via
`requestAnimationFrame` (désactivé si `prefers-reduced-motion: reduce`).
Deux types d'enseignes : des panneaux texte rectangulaires (`"panel"`) et
des flèches dont le contour est lui-même découpé en forme de flèche
(`"arrow"`). Chaque enseigne peut avoir une enseigne enfant (`child`)
suspendue en dessous, avec son propre balancement.

Le conteneur parent doit être en `position: relative` avec une hauteur
définie : les enseignes sont positionnées en `absolute` et pendent depuis
le bord haut du conteneur.

### Props (`NeonSignsProps`)

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `signs` | `Sign[]` | Non | `[]` | Liste des enseignes à afficher (voir tableau `Sign` ci-dessous). |
| `amplitude` | `number` | Non | `3` | Amplitude maximale du balancement, en degrés. |
| `speed` | `number` | Non | `1` | Multiplicateur global de vitesse du balancement. |
| `seed` | `number` | Non | `42` | Fige le placement et le balancement pseudo-aléatoires (via `mulberry32`). |
| `surface` | `string` | Non | `rgba(13,10,26,.82)` (fallback interne à `PanelFace`/`ArrowFace`) | Couleur de fond des panneaux/flèches. Priorité : `sign.surface` > `surface` > fallback interne (pour un enfant : `child.surface` > `sign.surface` > `surface` > fallback). |

### Champs d'une enseigne (`Sign`)

| Champ | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `type` | `"panel" \| "arrow"` | Non | `"panel"` | Type d'enseigne. |
| `color` | `string` | Oui | — | Couleur du néon. |
| `text` | `string` | Non | — | Texte affiché (requis en pratique pour `"panel"`, optionnel pour `"arrow"`). |
| `x` | `number` | Non | réparti automatiquement | Position horizontale en %. |
| `cable` | `number` | Non | aléatoire 40–110 | Longueur du câble en pixels. |
| `border` | `number` | Non | `3` | Épaisseur du tube néon, pour `"panel"`. |
| `size` | `number` | Non | `1` | Échelle de l'enseigne. |
| `depth` | `number` | Non | aléatoire 0.75–1.05 | Profondeur (0.7–1.1) ; `< 1` = enseigne plus loin (réduite, floutée, derrière). |
| `child` | `ChildSign` | Non | — | Enseigne enchaînée, suspendue sous celle-ci. |
| `shape` | `"straight" \| "rounded" \| "cat"` | Non | `"straight"` | Forme du contour, pour `"arrow"`. |
| `dir` | `"right" \| "left" \| "up" \| "down"` | Non | `"right"` | Orientation, pour `"arrow"`. |
| `weight` | `number` | Non | `3` | Épaisseur du tube néon, pour `"arrow"`. |
| `pulse` | `boolean \| 'sign' \| 'text'` | Non | — | Anime l'enseigne (`'sign'`) ou juste le texte (`'text'`/`true`) en pulsation. |
| `pulseScale` | `number` | Non | — | Échelle max de la pulsation. |
| `pulseDuration` | `number` | Non | — | Durée d'un cycle de pulsation en ms. |
| `typewriter` | `boolean` | Non | — | Effet machine à écrire sur le texte du panneau. |
| `typewriterSpeed` | `number` | Non | — | Vitesse de frappe. |
| `surface` | `string` | Non | — | Couleur de fond spécifique à cette enseigne (surcharge la prop `surface` globale). |

`ChildSign` reprend les mêmes champs que `Sign` à l'exception de `x`,
`depth` et `child` (une enseigne enfant ne peut pas avoir son propre
enfant).

### Exemple d'usage

```tsx
import NeonSigns from "@/components/NeonSigns"

export function Demo() {
  return (
    <div style={{ position: "relative", height: 280, overflow: "hidden" }}>
      <NeonSigns
        signs={[
          { type: "panel", text: "!lurk", color: "#9B6DFF", cable: 55, border: 3 },
          { type: "arrow", shape: "cat", dir: "right", color: "#FF6EC7" },
          {
            type: "panel", text: "!duel", color: "#4DD9AC", cable: 90,
            child: { type: "panel", text: "!accept", color: "#4DD9AC", cable: 28, size: 0.65 },
          },
          {
            type: "panel", text: "SUB", color: "#FF6EC7",
            pulse: "sign", pulseScale: 1.06, pulseDuration: 1800,
          },
          { type: "panel", text: "RAID", color: "#FFB347", typewriter: true, typewriterSpeed: 120 },
        ]}
        amplitude={3}
        speed={1}
        seed={42}
      />
    </div>
  )
}
```

Exemple réel tiré de `app/animations/page.tsx` : le conteneur est
positionné en `relative` avec une hauteur fixe, et un dégradé est
superposé en bas pour estomper le bas des câbles.

## Header

`layout/Header.tsx` est un fichier vide (0 octet) au moment de la
rédaction de cette documentation : aucun composant `Header` n'y est
actuellement implémenté ni exporté. Aucun fichier de l'application ne
l'importe. Il n'y a donc pas de props ni d'exemple d'usage à documenter
tant que ce composant n'est pas écrit.

## Footer

De même, `layout/Footer.tsx` est un fichier vide (0 octet) : aucun
composant `Footer` n'y est actuellement implémenté ni exporté, et aucun
fichier de l'application ne l'importe. À mettre à jour dès que ce
composant sera implémenté.

## Providers de contexte

Trois providers globaux sont montés à la racine de l'application, dans
`app/layout.tsx` :

```tsx
import { ThemeProvider } from "@/context/ThemeContext"
import { LanguageProvider } from "@/context/LanguageContext"
import { ToastProvider } from "@/context/ToastContext"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <ThemeProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
```

L'ordre d'imbrication est important : `ToastProvider` appelle en interne
`useTheme()` (pour styler ses toasts avec les couleurs du thème actif) et
doit donc être monté à l'intérieur de `ThemeProvider`.

Concernant les hooks du dossier `hooks/` : `hooks/theme.ts` et
`hooks/lang.ts` (cités dans le périmètre de cette doc) sont tous les deux
des fichiers vides (0 octet), non utilisés. Les hooks réellement
fonctionnels sont `useTheme` et `useLanguage`, exportés directement
depuis `context/ThemeContext.tsx` et `context/LanguageContext.tsx` (voir
ci-dessous).

### ThemeProvider / useTheme

`context/ThemeContext.tsx`. Gère le thème clair/sombre de l'application,
persisté dans `localStorage` (clé `catbut-theme`) et synchronisé via
`useSyncExternalStore` + l'événement `storage` (y compris entre onglets).
Au montage, pose l'attribut `data-theme` sur `document.documentElement`
avec la valeur courante. Le rendu serveur retourne toujours `'light'`
(via `getServerSnapshot`) pour éviter tout mismatch d'hydratation.

État et actions exposés par `useTheme()` :

| Champ | Type | Description |
|---|---|---|
| `theme` | `Theme` | Objet de thème complet (`themes[themeName]`, défini dans `shared/themes.ts`) — couleurs sémantiques (`background`, `primary`, `text`…) et overrides par composant (`theme.components.*`). |
| `themeName` | `ThemeName` (`'dark' \| 'light'`) | Nom du thème actif. |
| `setThemeName` | `(name: ThemeName) => void` | Change le thème actif : écrit dans `localStorage` puis déclenche un `StorageEvent` synthétique pour que le composant courant se re-rende immédiatement (sans attendre un vrai événement inter-onglets). |

`useTheme()` lève une erreur explicite (`useTheme must be used inside <ThemeProvider>`) s'il est appelé hors d'un `ThemeProvider`.

```tsx
// Wrapping (déjà fait dans app/layout.tsx)
import { ThemeProvider } from "@/context/ThemeContext"

<ThemeProvider>{children}</ThemeProvider>
```

```tsx
// Consommation dans un composant enfant
"use client"
import { useTheme } from "@/context/ThemeContext"

export function ThemeToggleButton() {
  const { theme, themeName, setThemeName } = useTheme()

  return (
    <button
      style={{ color: theme.text.hex ?? undefined }}
      onClick={() => setThemeName(themeName === "dark" ? "light" : "dark")}
    >
      {themeName === "dark" ? "Passer en clair" : "Passer en sombre"}
    </button>
  )
}
```

(Exemple réel similaire dans `app/ui/page.tsx` : un bouton bascule
`themeName` entre `'dark'` et `'light'` via `setThemeName`.)

### LanguageProvider / useLanguage

`context/LanguageContext.tsx`. Gère la locale active de l'application et
expose une fonction de traduction par namespace. La locale initiale est
lue depuis `localStorage` (clé `catbut-locale`) côté client, et vaut
`'en'` par défaut (y compris côté serveur, et actuellement seule locale
supportée dans `Locale`). Chaque changement de `locale` est persisté
dans `localStorage` via un `useEffect`.

État et actions exposés par `useLanguage()` :

| Champ | Type | Description |
|---|---|---|
| `locale` | `Locale` (`'en'`) | Locale active. |
| `setLocale` | `(l: Locale) => void` | Change la locale active (persistée automatiquement dans `localStorage`). |
| `ns` | `<K extends Namespace>(namespace: K) => Translations[K]` | Retourne l'objet de traductions du namespace demandé pour la locale active (ex. `ns('common')`). |

`useLanguage()` lève une erreur explicite (`useLanguage must be used inside <LanguageProvider>`) s'il est appelé hors d'un `LanguageProvider`.

```tsx
// Wrapping (déjà fait dans app/layout.tsx)
import { LanguageProvider } from "@/context/LanguageContext"

<LanguageProvider>{children}</LanguageProvider>
```

```tsx
// Consommation dans un composant enfant
"use client"
import { useLanguage } from "@/context/LanguageContext"

export function Greeting() {
  const { locale, setLocale, ns } = useLanguage()
  const common = ns("common") // namespace existant dans locales/en

  return (
    <div>
      <p>Locale actuelle : {locale}</p>
      <button onClick={() => setLocale("en")}>EN</button>
    </div>
  )
}
```

### ToastProvider / useToast

`context/ToastContext.tsx`. Fournit un système de notifications toast
empilées en bas à droite de l'écran (rendues via `createPortal` dans
`document.body`), avec disparition automatique après un délai (ou clic
pour fermer manuellement). Le rendu du portal est retardé côté client via
`useSyncExternalStore` pour éviter tout mismatch d'hydratation SSR (le
portal ne s'affiche qu'après le montage client). Les couleurs de chaque
toast sont dérivées du thème actif (`useTheme()`), le provider doit donc
être monté à l'intérieur d'un `ThemeProvider`.

État et actions exposés par `useToast()` :

| Champ | Type | Description |
|---|---|---|
| `toast` | `(message: ReactNode, opts?: { variant?: ToastVariant; duration?: number }) => void` avec sous-méthodes `success`, `warning`, `danger`, `info` | Fonction principale (appel direct = variante `'default'`) ; les raccourcis `toast.success(message, duration?)`, `toast.warning(...)`, `toast.danger(...)`, `toast.info(...)` évitent de passer `{ variant: ... }` explicitement. `duration` par défaut : `4000` ms ; `duration: 0` = toast infini (fermeture uniquement au clic). |
| `dismiss` | `(id: number) => void` | Ferme manuellement un toast par son id (utilisé en interne par le clic sur un toast ; rarement appelé directement puisque les ids ne sont pas retournés par `toast()`). |

`ToastVariant` = `'default' | 'success' | 'warning' | 'danger' | 'info'`.

`useToast()` lève une erreur explicite (`useToast must be used inside <ToastProvider>`) s'il est appelé hors d'un `ToastProvider`.

```tsx
// Wrapping (déjà fait dans app/layout.tsx, à l'intérieur de ThemeProvider)
import { ThemeProvider } from "@/context/ThemeContext"
import { ToastProvider } from "@/context/ToastContext"

<ThemeProvider>
  <ToastProvider>{children}</ToastProvider>
</ThemeProvider>
```

```tsx
// Consommation dans un composant enfant
"use client"
import { useToast } from "@/context/ToastContext"
import { Button } from "@/components/buttons/Button"

export function SaveButton() {
  const { toast } = useToast()

  async function handleSave() {
    try {
      // ... logique de sauvegarde
      toast.success("Profil enregistré avec succès")
    } catch {
      toast.danger("Échec de l'enregistrement. Réessayez.")
    }
  }

  return <Button onClick={handleSave}>Enregistrer</Button>
}
```

Exemple réel complet des variantes et durées dans `app/toast/page.tsx`
(page de démo `/toast`) : boutons déclenchant `toast.success`,
`toast.warning`, `toast.danger`, `toast.info`, `toast(...)` (défaut), et
des durées `1000`/`4000`/`8000`/`0` ms.
