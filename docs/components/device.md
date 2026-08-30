# Maquettes d'appareils (Device frames)

Le dossier `components/device/` regroupe des composants purement décoratifs
qui permettent de simuler des cadres d'appareils — desktop (macOS / Windows /
générique) et mobile (iOS / Android / générique) — autour d'un contenu
quelconque (typiquement un screenshot de produit ou un aperçu d'UI, comme sur
une landing page ou une page de documentation). Le composant central,
`DeviceFrame`, joue le rôle de conteneur : il gère la forme du châssis
(coins arrondis, encoche, notch, barre de titre…) et délègue l'affichage des
éléments décoratifs (barre desktop, notch/caméra, home indicator) aux
sous-composants "chrome" du dossier. Ces sous-composants peuvent aussi être
utilisés seuls, en dehors de `DeviceFrame`, si besoin d'une composition
personnalisée.

## DeviceFrame

Composant conteneur principal. Dessine le châssis d'un appareil (téléphone,
desktop, ou boîte libre sans chrome) et positionne son contenu (`children`)
à l'intérieur, avec le chrome décoratif approprié (barre de titre desktop,
notch/caméra en haut de téléphone, home indicator en bas). Le chrome par
défaut peut être masqué (`showHeader`/`showFooter`) ou entièrement remplacé
par du contenu personnalisé via `header`/`footer`.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `type` | `'phone' \| 'desktop' \| 'free'` | Oui | — | Type de châssis. `'phone'` et `'desktop'` appliquent une taille par défaut et un chrome OS ; `'free'` est une boîte neutre sans chrome, avec juste `overflow: hidden`. |
| `phoneStyle` | `'generic' \| 'ios' \| 'android'` | Non | `'ios'` | Style du chrome téléphone (notch iOS, caméra punch-hole Android, ou encoche générique). N'a d'effet que si `type="phone"`. |
| `desktopStyle` | `'macos' \| 'windows' \| 'generic'` | Non | `'macos'` | Style de la barre de titre desktop. N'a d'effet que si `type="desktop"`. |
| `showHeader` | `boolean` | Non | `true` | Affiche/masque le chrome décoratif du haut (notch téléphone ou barre de titre desktop) par défaut. Sans effet si `header` est fourni sur desktop (sur `type="phone"`, `header` remplace `top` mais reste soumis à la présence de `showHeader` côté rendu du chrome par défaut). |
| `showFooter` | `boolean` | Non | `true` | Affiche/masque le chrome décoratif du bas (home indicator iOS). Les styles Android et generic n'ont pas de footer décoratif par défaut. |
| `header` | `ReactNode` | Non | — | Remplace complètement le chrome du haut par défaut (notch / barre OS) par du contenu personnalisé. |
| `footer` | `ReactNode` | Non | — | Remplace complètement le chrome du bas par défaut (home indicator) par du contenu personnalisé. |
| `children` | `ReactNode` | Oui | — | Contenu affiché à l'intérieur du cadre (ex : screenshot, UI de démo). |
| `width` | `number \| string` | Non | `280` (phone) / `720` (desktop) / `'100%'` (free) | Largeur du cadre. |
| `height` | `number \| string` | Non | `580` (phone) / `460` (desktop) / `'100%'` (free) | Hauteur du cadre. |
| `className` | `string` | Non | — | Classe CSS appliquée au conteneur racine. |
| `style` | `CSSProperties` | Non | — | Styles inline supplémentaires, fusionnés (et prioritaires) sur les styles par défaut du conteneur racine. |

```tsx
import { DeviceFrame } from "@/components/device/DeviceFrame"

export function Demo() {
  return (
    <DeviceFrame type="phone" phoneStyle="ios" width={220} height={440}>
      <div style={{ width: "100%", height: "100%", background: "#0d0b1a" }}>
        {/* contenu de l'écran (screenshot, UI...) */}
      </div>
    </DeviceFrame>
  )
}
```

## DesktopBarMacOS

Barre de titre façon macOS : trois pastilles de contrôle de fenêtre
(rouge / jaune / vert) à gauche, et une barre d'adresse arrondie centrée
affichant une URL (ou un contenu personnalisé via `children`).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `url` | `string` | Non | `'catbut.gg'` | URL affichée dans la barre d'adresse centrée. Ignoré si `children` est fourni. |
| `children` | `ReactNode` | Non | — | Contenu personnalisé affiché à la place de la barre d'adresse (ex : menu, champ de recherche). |

```tsx
import { DesktopBarMacOS } from "@/components/device/DesktopBarMacOS"

export function Demo() {
  return <DesktopBarMacOS url="catbut.gg/stream" />
}
```

## DesktopBarWindows

Barre de titre façon Windows : titre aligné à gauche, boutons de fenêtre
(`−`, `□`, `×`) à droite, sur fond sombre.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `title` | `string` | Non | `'CatBut'` | Titre affiché à gauche de la barre. Ignoré si `children` est fourni. |
| `children` | `ReactNode` | Non | — | Contenu personnalisé affiché à gauche, à la place du titre. |

```tsx
import { DesktopBarWindows } from "@/components/device/DesktopBarWindows"

export function Demo() {
  return <DesktopBarWindows title="Mon Application" />
}
```

## DesktopBarGeneric

Barre de titre neutre, sans référence à un OS précis : trois points
décoratifs gris à gauche, et un titre centré (ou un contenu personnalisé via
`children`).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `title` | `string` | Non | `'CatBut'` | Titre affiché centré. Ignoré si `children` est fourni. |
| `children` | `ReactNode` | Non | — | Contenu personnalisé affiché à la place du titre. |

```tsx
import { DesktopBarGeneric } from "@/components/device/DesktopBarGeneric"

export function Demo() {
  return <DesktopBarGeneric title="Dashboard" />
}
```

## PhoneNotchIOS

Notch noir centré en haut de l'écran, façon iPhone classique (avec encoche).
Ne prend aucune prop — purement décoratif, positionné en `absolute` par
rapport à son conteneur (généralement le cadre interne de `DeviceFrame`).

Ce composant ne prend aucune prop.

```tsx
import { PhoneNotchIOS } from "@/components/device/PhoneNotchIOS"

export function Demo() {
  return (
    <div style={{ position: "relative", width: 200, height: 400 }}>
      <PhoneNotchIOS />
    </div>
  )
}
```

## PhoneCameraAndroid

Caméra perforée (punch-hole) centrée en haut de l'écran, façon Android
moderne. Ne prend aucune prop — purement décoratif, positionné en
`absolute`.

Ce composant ne prend aucune prop.

```tsx
import { PhoneCameraAndroid } from "@/components/device/PhoneCameraAndroid"

export function Demo() {
  return (
    <div style={{ position: "relative", width: 200, height: 400 }}>
      <PhoneCameraAndroid />
    </div>
  )
}
```

## PhoneGenericTop

Encoche neutre simple en haut de l'écran (haut-parleur + caméra stylisés),
sans référence à une marque précise. Ne prend aucune prop.

Ce composant ne prend aucune prop.

```tsx
import { PhoneGenericTop } from "@/components/device/PhoneGenericTop"

export function Demo() {
  return (
    <div style={{ position: "relative", width: 200, height: 400 }}>
      <PhoneGenericTop />
    </div>
  )
}
```

## PhoneHomeIndicatorIOS

Petite barre "home indicator" en bas de l'écran, façon iPhone sans bouton
home physique. Ne prend aucune prop — purement décoratif, positionné en
`absolute`.

Ce composant ne prend aucune prop.

```tsx
import { PhoneHomeIndicatorIOS } from "@/components/device/PhoneHomeIndicatorIOS"

export function Demo() {
  return (
    <div style={{ position: "relative", width: 200, height: 400 }}>
      <PhoneHomeIndicatorIOS />
    </div>
  )
}
```

## Composer un appareil complet

Le plus souvent, `DeviceFrame` s'utilise seul avec les props `type`,
`phoneStyle`/`desktopStyle` : il choisit et positionne lui-même le bon
sous-composant de chrome. Il est aussi possible de fournir un chrome
personnalisé via `header`/`footer`, en composant soi-même les
sous-composants (ou du JSX libre) — c'est ce que fait la page de démo
`app/device/page.tsx`.

### Rendu desktop (barre latérale + stats, style macOS)

Cas d'usage réel tiré de `app/device/page.tsx` : `DeviceFrame` en
`type="desktop"` avec `desktopStyle="macos"` gère automatiquement la barre
de titre macOS (`DesktopBarMacOS`), le footer étant désactivé.

```tsx
import { DeviceFrame } from "@/components/device/DeviceFrame"

export function DashboardPreview() {
  return (
    <DeviceFrame type="desktop" desktopStyle="macos" width="100%" height={240} showFooter={false}>
      <div style={{ width: "100%", height: "100%", background: "#0f0c1d", display: "grid", gridTemplateColumns: "140px 1fr" }}>
        <div style={{ background: "rgba(155,109,255,.06)", padding: 12 }}>
          {/* navigation latérale */}
        </div>
        <div style={{ padding: 16 }}>
          <p>Dashboard</p>
          <p>catbut.gg · 1.2k viewers en direct</p>
        </div>
      </div>
    </DeviceFrame>
  )
}
```

Il est également possible de remplacer entièrement la barre par défaut en
composant soi-même `DesktopBarMacOS` (ou `DesktopBarWindows` /
`DesktopBarGeneric`) via la prop `header` :

```tsx
import { DeviceFrame } from "@/components/device/DeviceFrame"

export function CustomHeaderPreview() {
  return (
    <DeviceFrame
      type="desktop"
      width="100%"
      height={260}
      header={
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px" }}>
          <span style={{ flex: 1, textAlign: "center", fontSize: 12 }}>Mon header custom</span>
        </div>
      }
    >
      <div style={{ width: "100%", height: "100%" }}>{/* contenu */}</div>
    </DeviceFrame>
  )
}
```

### Rendu mobile (iOS, header custom + liste)

Cas d'usage réel tiré de `app/device/page.tsx` : `DeviceFrame` en
`type="phone"` avec `phoneStyle="ios"` insère normalement `PhoneNotchIOS`
en haut et `PhoneHomeIndicatorIOS` en bas ; ici, le `header` par défaut est
remplacé par un titre personnalisé (le notch disparaît au profit du
contenu fourni), tandis que le home indicator reste affiché via le
`footer` par défaut.

```tsx
import { DeviceFrame } from "@/components/device/DeviceFrame"

export function MobilePreview() {
  return (
    <DeviceFrame
      type="phone"
      phoneStyle="ios"
      width={220}
      height={440}
      header={
        <div style={{ paddingTop: 32, textAlign: "center" }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 500 }}>CatBut</span>
        </div>
      }
    >
      <div style={{ width: "100%", height: "100%", background: "#0d0b1a", padding: "70px 12px 32px", boxSizing: "border-box" }}>
        {["Stream actif", "Chat replay", "Clips récents"].map(item => (
          <div key={item} style={{ background: "rgba(155,109,255,.12)", borderRadius: 10, padding: "10px 14px", marginBottom: 10 }}>
            {item}
          </div>
        ))}
      </div>
    </DeviceFrame>
  )
}
```

### Assembler un chrome desktop entièrement manuel

Pour des cas plus avancés (par exemple combiner une barre OS avec une
barre d'onglets), on peut composer le chrome soi-même dans `header` plutôt
que de dépendre du rendu automatique de `DeviceFrame` :

```tsx
import { DeviceFrame } from "@/components/device/DeviceFrame"
import { DesktopBarMacOS } from "@/components/device/DesktopBarMacOS"

function TabBar() {
  return (
    <div style={{ display: "flex", gap: 6, padding: "6px 10px", background: "#f4f2fa" }}>
      <span style={{ fontSize: 11, padding: "2px 8px" }}>Onglet 1</span>
      <span style={{ fontSize: 11, padding: "2px 8px" }}>Onglet 2</span>
    </div>
  )
}

export function BrowserWithTabs() {
  return (
    <DeviceFrame
      type="desktop"
      width="100%"
      height={280}
      header={
        <>
          <DesktopBarMacOS url="catbut.gg" />
          <TabBar />
        </>
      }
    >
      <div style={{ width: "100%", height: "100%" }}>{/* contenu */}</div>
    </DeviceFrame>
  )
}
```
