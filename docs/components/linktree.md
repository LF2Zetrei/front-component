# Linktree thématique

Ces composants sont des briques décoratives et thématiques réutilisées pour composer
une page de type "linktree" stylée (fond animé, badge de clan, mise en scène d'une
communauté). Ils ne portent pas de logique métier : ils gèrent uniquement le rendu
visuel et l'animation, et sont assemblés dans une page de démo comme
`app/linktree/page.tsx` (actuellement une page thématique "DuchessCats").

Composants couverts :

- [`ClanBadge`](#clanbadge) — badge circulaire animé signalant l'appartenance à un clan.
- [`GrimClan`](#grimclan) — ensemble de sous-composants pour un mode "Grim Clan" (bouton de bascule + membres affichés en fond).
- [`StarrySky`](#starrysky) — fond animé de ciel étoilé scintillant.

## ClanBadge

Badge décoratif circulaire (logo de clan) avec effet de bascule 3D (`Tilt` en mode
pendule) et halo dégradé. Il ne gère que le contenu visuel : son positionnement
(par ex. à cheval sur le bord d'une carte) est délégué au CSS de la page qui
l'utilise. Si `src` n'est pas fourni, un `fallback` textuel est affiché à la place
via le composant `Avatar`.

Fichier : `components/linktree/Clanbadge.tsx`

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `src` | `string` | Non | `undefined` | Chemin/URL du logo du clan. Tant qu'il n'est pas fourni, `fallback` est affiché à la place. |
| `fallback` | `string` | Non | `'?'` | Texte affiché par `Avatar` en l'absence de `src`. |
| `className` | `string` | Non | `undefined` | Classe CSS appliquée au wrapper `Tilt` (utile pour le positionnement externe). |
| `style` | `CSSProperties` | Non | `undefined` | Styles inline appliqués au wrapper `Tilt`. |

### Exemple d'usage

```tsx
import { ClanBadge } from "@/components/linktree/Clanbadge"

export function ClanBadgeExample() {
  return (
    <div className={styles.clanBadgeWrap}>
      <ClanBadge fallback="?" src="/duchesscats/grim_clan.png" />
    </div>
  )
}
```

## GrimClan

Regroupe les éléments nécessaires à un mode "Grim Clan" activable sur une page
linktree : une liste mockée de membres (`GRIM_MEMBERS`), une carte de membre
affichée en grand format dans le fond de la page (`GrimMemberCard`), et le bouton
qui bascule ce mode (`GrimClanButton`).

Fichier : `components/linktree/GrimClan.tsx`

### `GRIM_MEMBERS`

Tableau constant exporté, de type `GrimMember[]` (`{ pseudo: string; href: string }`),
contenant les pseudos et liens Twitch mockés des membres du clan — à remplacer par
les vraies données quand elles sont disponibles.

### `GrimMemberCard`

Affiche le pseudo d'un membre en grand texte vertical, positionné en `fixed` dans
l'espace entre le bord de l'écran et la carte centrale. L'apparition est progressive
(slide + fade depuis le bord), avec un délai croissant selon `index` pour que les
membres apparaissent l'un après l'autre.

#### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `member` | `GrimMember` (`{ pseudo: string; href: string }`) | Oui | — | Membre du clan à afficher (pseudo + lien externe). |
| `side` | `'left' \| 'right'` | Oui | — | Côté de l'écran sur lequel positionner la carte. |
| `index` | `number` | Oui | — | Rang du membre : détermine le décalage vertical (`top`) et le délai d'apparition (`index * 350ms`). |
| `visible` | `boolean` | Oui | — | Contrôle l'apparition (`true`) ou la disparition (`false`) de la carte. |

### `GrimClanButton`

Bouton déclencheur du mode Grim Clan. Change d'apparence (couleurs, police,
ombre) selon l'état actif (`grimMode`).

#### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `grimMode` | `boolean` | Oui | — | État actif/inactif du mode Grim Clan, pilote le style du bouton. |
| `onToggle` | `() => void` | Oui | — | Callback appelé au clic pour basculer le mode. |
| `src` | `string` | Non | `undefined` | Logo affiché à gauche du texte du bouton. |
| `style` | `CSSProperties` | Non | `undefined` | Styles inline additionnels fusionnés avec les styles par défaut du bouton. |
| `className` | `string` | Non | `undefined` | Classe CSS appliquée au bouton. |

### Exemple d'usage

```tsx
import { useState } from "react"
import {
  GrimClanButton,
  GrimMemberCard,
  GRIM_MEMBERS,
} from "@/components/linktree/GrimClan"

export function GrimClanExample() {
  const [grimMode, setGrimMode] = useState(false)

  return (
    <>
      {GRIM_MEMBERS.map((member, i) => (
        <GrimMemberCard
          key={member.pseudo}
          member={member}
          side={i % 2 === 0 ? 'right' : 'left'}
          index={i}
          visible={grimMode}
        />
      ))}

      <GrimClanButton
        grimMode={grimMode}
        onToggle={() => setGrimMode((g) => !g)}
      />
    </>
  )
}
```

## StarrySky

Fond animé de ciel étoilé, purement décoratif (`aria-hidden`). Génère `count`
étoiles positionnées et dimensionnées aléatoirement au montage, chacune animée
avec un scintillement (`catbut-twinkle`) dont la durée et le délai sont aussi
randomisés pour éviter un effet synchronisé.

Fichier : `components/linktree/StarrySky.tsx`

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `count` | `number` | Non | `60` | Nombre d'étoiles générées dans le conteneur. |
| `className` | `string` | Non | `undefined` | Classe CSS appliquée au conteneur des étoiles. |
| `style` | `CSSProperties` | Non | `undefined` | Styles inline fusionnés avec les styles par défaut (positionnement absolu en fond, `pointer-events: none`). |

> Nécessite l'animation CSS `catbut-twinkle` définie globalement (keyframes de scintillement) pour que l'effet visuel s'applique.

### Exemple d'usage

```tsx
import { StarrySky } from "@/components/linktree/StarrySky"

export function StarrySkyExample() {
  return (
    <div style={{ position: 'relative' }}>
      <StarrySky count={55} />
      {/* contenu affiché par-dessus le fond étoilé */}
    </div>
  )
}
```

## Exemple de composition

Inspiré de `app/linktree/page.tsx`, voici comment `StarrySky`, `ClanBadge` et les
éléments de `GrimClan` sont assemblés pour composer une page linktree thématique
avec un mode "Grim" activable :

```tsx
"use client"
import { CSSProperties, useState } from "react"
import { StarrySky } from "@/components/linktree/StarrySky"
import { ClanBadge } from "@/components/linktree/Clanbadge"
import { GrimClanButton, GrimMemberCard, GRIM_MEMBERS } from "@/components/linktree/GrimClan"
import { Card } from "@/components/cards/Card"
import { Avatar } from "@/components/Images/Avatar"
import { Button } from "@/components/buttons/Button"
import styles from "./duchesscats.module.css"

export default function DuchessCatsLinktree() {
  const [grimMode, setGrimMode] = useState(false)

  return (
    <div className={styles.page} data-grim={grimMode ? 'true' : undefined}>
      {/* Membres du clan, positionnés en fond, visibles uniquement en mode Grim */}
      {GRIM_MEMBERS.map((m, i) => (
        <GrimMemberCard
          key={m.pseudo}
          member={m}
          side={i % 2 === 0 ? 'right' : 'left'}
          index={i}
          visible={grimMode}
        />
      ))}

      <Card
        variant="ghost"
        padding={0}
        className={`${styles.card} ${grimMode ? styles.cardGrim : ''}`}
        style={{ position: 'relative' } as CSSProperties}
      >
        {/* Fond animé, moins d'étoiles en mode Grim pour une ambiance plus sombre */}
        <StarrySky count={grimMode ? 20 : 55} />

        <div className={styles.content}>
          <div className={styles.identityGroup}>
            <Avatar size="xl" fallback="DC" src="/duchesscats/avatar.png" />
            <p className={styles.name}>DuchessCats</p>
            <p className={styles.subtitle}>
              {grimMode ? 'Streamers I recommand' : 'welcome to my cozy corner ✨'}
            </p>
          </div>

          <div className={styles.linkList}>
            <Button href="https://twitch.tv/duchesscats" variant="glass" size="xl">
              Watch live on Twitch
            </Button>

            {/* Bouton toujours visible, déclenche la bascule du mode Grim */}
            <GrimClanButton
              grimMode={grimMode}
              onToggle={() => setGrimMode((g) => !g)}
            />
          </div>
        </div>
      </Card>

      {/* Badge de clan positionné à cheval sur le bord de la carte via le CSS */}
      <div className={styles.clanBadgeWrap}>
        <ClanBadge fallback="?" src="/duchesscats/grim_clan.png" />
      </div>
    </div>
  )
}
```
