# Animations

Le dossier `components/animations/` regroupe des composants React/TypeScript autonomes qui encapsulent des effets visuels courants (fondus, révélation au scroll, carrousel, tilt, machine à écrire, etc.). Chacun est indépendant, se pilote entièrement via ses props, et repose selon les cas sur `requestAnimationFrame`, `setInterval`, `IntersectionObserver` ou de simples transitions CSS. Tous exportent un **export nommé** (pas de `export default`) — l'import doit donc utiliser les accolades `{ ... }`.

## Carousel

Carrousel de slides avec défilement automatique optionnel, boutons prev/next, indicateurs (dots) et glisser à la souris. Chaque enfant direct devient une slide ; la navigation change simplement l'index affiché (pas de clonage de slides pour l'infini, juste un rebouclage de l'index).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Les slides ; chaque enfant direct est traité comme une slide distincte |
| `autoPlay` | `boolean` | Non | `true` | Active le défilement automatique |
| `autoPlayInterval` | `number` | Non | `5000` | Intervalle en ms entre deux slides en autoPlay |
| `showButtons` | `boolean` | Non | `false` | Affiche les boutons "Prev"/"Next" |
| `showDots` | `boolean` | Non | `true` | Affiche les indicateurs de position |
| `swipe` | `boolean` | Non | `false` | Active la navigation par glisser (souris) |
| `infinite` | `boolean` | Non | `true` | Boucle en fin/début de liste plutôt que de s'arrêter |
| `duration` | `number` | Non | `40` | Durée (ms) des transitions CSS internes |
| `className` | `string` | Non | — | Classe CSS appliquée au conteneur racine |

```tsx
"use client";

import { Carousel } from "@/components/animations/Carousel";

export default function Home() {
  return (
    <Carousel autoPlay autoPlayInterval={5000} showButtons showDots swipe infinite duration={400}>
      <div>Slide 1</div>
      <div>Slide 2</div>
      <div>Slide 3</div>
    </Carousel>
  );
}
```

⚠️ Le composant n'a pas de directive `"use client"` intégrée : il utilise `useState`/`useEffect`, il doit donc être rendu dans un arbre client (page ou composant parent marqué `"use client"`). Malgré son nom, `swipe` ne gère que les événements souris (`onMouseDown/Move/Up`), pas le tactile. Les boutons "Prev"/"Next" et les dots n'ont aucun style par défaut (le composant s'appuie sur des classes utilitaires type Tailwind, ex. `opacity-100`/`opacity-50`, à fournir par le projet hôte).

## CountUp

Anime un nombre de `start` jusqu'à `target` via `requestAnimationFrame`, et enveloppe le résultat dans un `FadeIn` pour une apparition combinée (fondu + comptage).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `start` | `number` | Non | `0` | Valeur de départ du compteur |
| `target` | `number` | Oui | — | Valeur finale à atteindre |
| `duration` | `number` | Non | `400` | Durée totale de l'animation en ms |
| `direction` | `'up' \| 'down' \| 'left' \| 'right' \| 'none'` | Non | `'up'` | Direction du fondu d'entrée (transmise à `FadeIn`) |
| `className` | `string` | Non | — | Classe CSS transmise au wrapper `FadeIn` |

```tsx
"use client";

import { CountUp } from "@/components/animations/CountUp";

export default function Stats() {
  return (
    <div>
      <CountUp target={348} duration={1200} direction="up" />
      <span> commandes</span>
    </div>
  );
}
```

⚠️ Dépend directement de `FadeIn` (`components/animations/FadeIn.tsx`) — les deux fichiers doivent rester ensemble. Pas de directive `"use client"` propre : à utiliser dans un arbre client. La valeur affichée est arrondie (`Math.round`), pas de formatage (séparateurs de milliers, décimales, etc.).

## FadeIn

Fait apparaître son contenu en fondu (opacité + translation optionnelle) dès le montage du composant, via un `requestAnimationFrame` qui bascule un état `isVisible` juste après le premier rendu.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu à faire apparaître |
| `direction` | `'up' \| 'down' \| 'left' \| 'right' \| 'none'` | Non | `'none'` | Direction du déplacement combiné au fondu |
| `duration` | `number` | Non | `600` | Durée de la transition en ms |
| `delay` | `number` | Non | `0` | Délai avant le début de l'animation en ms |
| `distance` | `number` | Non | `40` | Distance de translation en px |
| `className` | `string` | Non | — | Classe CSS du conteneur |

```tsx
"use client";

import { FadeIn } from "@/components/animations/FadeIn";

export default function Hero() {
  return (
    <FadeIn direction="up" duration={700} distance={30}>
      <h1>Bienvenue</h1>
    </FadeIn>
  );
}
```

⚠️ L'animation se déclenche au **montage** du composant, pas au scroll (pour un déclenchement au scroll, voir `ScrollReveal`). Pas de directive `"use client"` propre.

## FadeOut

Composant contrôlé : affiche ou masque son contenu en fondu selon la prop `visible`, gérée par le parent (pas d'état interne de visibilité).

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu à afficher/masquer |
| `direction` | `'up' \| 'down' \| 'left' \| 'right' \| 'none'` | Non | `'none'` | Direction du déplacement lors de la disparition |
| `duration` | `number` | Non | `600` | Durée de la transition en ms |
| `delay` | `number` | Non | `0` | Délai avant le début de la transition en ms |
| `distance` | `number` | Non | `40` | Distance de translation en px |
| `visible` | `boolean` | Non | `true` | Contrôle l'état affiché/masqué (piloté par le parent) |
| `className` | `string` | Non | — | Classe CSS du conteneur |

```tsx
"use client";

import { useState } from "react";
import { FadeOut } from "@/components/animations/FadeOut";

export default function Toggleable() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <button onClick={() => setVisible((v) => !v)}>Basculer</button>
      <FadeOut visible={visible} direction="up" duration={500} distance={24}>
        <p>Ce contenu disparaît en fondu</p>
      </FadeOut>
    </>
  );
}
```

⚠️ Contrairement à ce que le nom suggère seul, `visible` par défaut à `true` : le composant est visible au montage, il faut explicitement passer `visible={false}` pour le masquer. L'élément reste dans le DOM même masqué (`opacity: 0`), il n'est jamais démonté. Pas de directive `"use client"` propre.

## FlipAny

Carte "flip" en 3D (perspective CSS) qui retourne son contenu recto/verso au clic, avec un léger effet d'inclinaison au survol avant le clic.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `front` | `ReactNode` | Oui | — | Contenu affiché à l'endroit |
| `back` | `ReactNode` | Oui | — | Contenu affiché au verso |
| `direction` | `'horizontal' \| 'vertical'` | Non | `'horizontal'` | Axe de rotation (`rotateY` ou `rotateX`) |
| `duration` | `number` | Non | `600` | Durée du flip en ms |
| `width` | `number \| string` | Non | `'100%'` | Largeur du conteneur |
| `height` | `number \| string` | Non | `'100%'` | Hauteur du conteneur |
| `className` | `string` | Non | — | Classe CSS additionnelle (ajoutée à `catbut-flip`) |

```tsx
import { FlipAny } from "@/components/animations/FlipAny";

export default function Card() {
  return (
    <FlipAny
      width={200}
      height={130}
      direction="horizontal"
      front={<div>Recto</div>}
      back={<div>Verso</div>}
    />
  );
}
```

⚠️ Contient déjà `"use client"` en tête de fichier — utilisable directement, y compris depuis un Server Component parent. Le clic bascule l'état en interne, sans callback exposé pour observer le changement.

## InfiniteScroll

Bandeau qui défile en continu (façon "marquee") en dupliquant deux fois le contenu dans le DOM pour créer une boucle visuelle sans coupure ; l'animation avance via `requestAnimationFrame` en modifiant directement `transform`.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu répété en boucle |
| `direction` | `'vertical' \| 'horizontal'` | Non | `'horizontal'` | Axe de défilement |
| `speed` | `number` | Non | `400` | Vitesse de défilement (px/s environ) |
| `pauseOnHover` | `boolean` | Non | `false` | Met en pause au survol de la souris |
| `gap` | `number` | Non | `15` | Espacement (px) entre les éléments et entre les deux copies |
| `className` | `string` | Non | — | Classe CSS du conteneur externe |

```tsx
"use client";

import { InfiniteScroll } from "@/components/animations/InfiniteScroll";

export default function Ticker() {
  return (
    <InfiniteScroll direction="horizontal" speed={60} pauseOnHover gap={16}>
      {["SUB", "RAID", "BITS", "HYPE"].map((t) => (
        <span key={t}>{t}</span>
      ))}
    </InfiniteScroll>
  );
}
```

⚠️ Le contenu est rendu **deux fois** dans le DOM (deux copies successives) : évitez d'y placer des éléments avec des `id` uniques ou des effets de bord par instance. Le seuil de rebouclage est mesuré sur la taille de la première copie (`offsetWidth`/`offsetHeight`) : si les enfants n'ont pas de taille stable au montage, la boucle peut être imparfaite. Pas de directive `"use client"` propre.

## Modal

Fenêtre modale rendue via `createPortal` dans `document.body`, avec fermeture à l'Échap, verrouillage du scroll du body pendant l'ouverture, et fermeture au clic sur l'overlay (optionnelle). Elle consomme le thème courant via `useTheme()`.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `open` | `boolean` | Oui | — | Affiche ou non le modal |
| `onClose` | `() => void` | Oui | — | Appelé à la fermeture (Échap, clic overlay, bouton croix) |
| `title` | `ReactNode` | Non | — | En-tête du modal |
| `children` | `ReactNode` | Non | — | Corps du modal |
| `footer` | `ReactNode` | Non | — | Pied du modal (actions) |
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | Non | `'md'` | Largeur du modal (360 / 480 / 680 / `92vw`) |
| `closeOnOverlayClick` | `boolean` | Non | `true` | Ferme au clic en dehors du contenu |
| `className` | `string` | Non | — | Classe CSS de la boîte de dialogue |
| `style` | `CSSProperties` | Non | — | Styles inline additionnels (fusionnés après le style par défaut) |

```tsx
"use client";

import { useState } from "react";
import { Modal } from "@/components/animations/Modal";

export default function DeleteAction() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Supprimer</button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirmer la suppression"
        closeOnOverlayClick={false}
        footer={<button onClick={() => setOpen(false)}>Annuler</button>}
      >
        Cette action est irréversible.
      </Modal>
    </>
  );
}
```

⚠️ Contient déjà `"use client"`. Nécessite d'être monté sous un `ThemeProvider` (`@/context/ThemeContext`) — `useTheme()` lève une erreur sinon. Dépend aussi de `@/lib/colors` (`toCSS`, `toBorderCSS`, `toTextCSS`). Ne rend rien tant que `open` est `false` (aucune animation de sortie ou "unmount" progressif).

## Parallax

Fait dériver son contenu au scroll (effet parallax) en recalculant sa position via `scroll` (passif, throttlé par `requestAnimationFrame`) et en appliquant un `translate` proportionnel à `factor`.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu à faire dériver |
| `factor` | `number` | Non | `0.5` | Intensité de l'effet (plus grand = déplacement plus marqué) |
| `direction` | `'vertical' \| 'horizontal'` | Non | `'vertical'` | Axe de la translation |
| `className` | `string` | Non | — | Classe CSS du conteneur |

```tsx
"use client";

import { Parallax } from "@/components/animations/Parallax";

export default function Section() {
  return (
    <Parallax factor={0.3} direction="vertical">
      <div>Élément qui dérive au scroll</div>
    </Parallax>
  );
}
```

⚠️ La position "naturelle" de l'élément (`naturalTopAbs`) est calculée une seule fois au montage : si la mise en page change ensuite (redimensionnement, contenu dynamique au-dessus), l'effet peut se désynchroniser tant que le composant n'est pas remonté. Pas de directive `"use client"` propre.

## Pulse

Fait "respirer" son contenu en boucle infinie via une animation CSS `@keyframes` générée dynamiquement (nom unique par instance grâce à `useId`) et injectée dans une balise `<style>`.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu animé |
| `duration` | `number` | Non | `2000` | Durée d'un cycle de pulsation en ms |
| `scale` | `number` | Non | `1.05` | Facteur de grossissement au pic de l'animation |
| `opacity` | `boolean` | Non | — | Déclaré dans le type mais **non utilisé** par le composant (voir avertissement) |
| `className` | `string` | Non | — | Classe CSS du conteneur |

```tsx
import { Pulse } from "@/components/animations/Pulse";

export default function LiveBadge() {
  return (
    <Pulse scale={1.08} duration={1800}>
      <span>● LIVE</span>
    </Pulse>
  );
}
```

⚠️ La prop `opacity` existe dans `PulseProps` mais n'est ni déstructurée ni utilisée dans l'implémentation actuelle : la passer n'a aucun effet visuel. Chaque instance injecte sa propre balise `<style>` (léger surcoût si le composant est utilisé en très grand nombre sur une même page).

## ScrollContainer

Conteneur scrollable qui peut soit défiler automatiquement en boucle (`auto=true`, via `requestAnimationFrame` en pilotant `scrollTop`/`scrollLeft`), soit se comporter comme une simple zone de scroll manuel.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu scrollable |
| `direction` | `'horizontal' \| 'vertical'` | Non | `'vertical'` | Axe de défilement |
| `auto` | `boolean` | Non | `false` | Active le défilement automatique en boucle |
| `speed` | `number` | Non | `400` | Vitesse du défilement automatique (px/s environ) |
| `pauseOnHover` | `boolean` | Non | `false` | Met en pause le défilement auto au survol |
| `className` | `string` | Non | — | Classe CSS du conteneur externe |
| `style` | `CSSProperties` | Non | — | Styles inline fusionnés sur le conteneur externe |

```tsx
"use client";

import { ScrollContainer } from "@/components/animations/ScrollContainer";

export default function ItemsRow() {
  return (
    <ScrollContainer direction="horizontal" style={{ height: 60 }}>
      <div style={{ display: "flex", gap: 12 }}>
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i}>item {i + 1}</span>
        ))}
      </div>
    </ScrollContainer>
  );
}
```

⚠️ Quand `auto={false}` (par défaut), il s'agit d'un simple wrapper avec `overflow` géré selon `direction` — le scroll est alors purement manuel (utilisateur/molette). Pas de directive `"use client"` propre.

## ScrollReveal

Révèle son contenu (fondu + translation) lorsqu'il entre dans le viewport, via un `IntersectionObserver`. La révélation est déclenchée une seule fois et n'est jamais annulée si l'élément ressort du viewport.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu à révéler |
| `direction` | `'up' \| 'down' \| 'left' \| 'right'` | Non | `'up'` | Direction du déplacement d'entrée |
| `duration` | `number` | Non | `600` | Durée de la transition en ms |
| `delay` | `number` | Non | `0` | Délai avant le début de la transition en ms |
| `distance` | `number` | Non | `40` | Distance de translation en px |
| `threshold` | `number` | Non | `0.1` | Fraction de visibilité (0–1) déclenchant la révélation |
| `className` | `string` | Non | — | Classe CSS du conteneur |

```tsx
"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";

export default function Section() {
  return (
    <ScrollReveal direction="up" duration={600} distance={40} threshold={0.15}>
      <div>Ce bloc apparaît au scroll</div>
    </ScrollReveal>
  );
}
```

⚠️ L'`IntersectionObserver` est créé une seule fois au montage (dépendances d'effet vides) : modifier `threshold` (ou les autres props) après le montage ne recrée pas l'observateur. Une fois révélé, l'élément reste visible même s'il quitte le viewport (pas d'animation de sortie). Pas de directive `"use client"` propre.

## StaggerChildren

Anime chaque enfant direct en fondu (via `FadeIn`) avec un délai croissant (`index * staggerDelay`), pour un effet d'apparition en cascade.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Liste d'enfants à animer un par un |
| `staggerDelay` | `number` | Non | `120` | Délai (ms) ajouté entre chaque enfant successif |
| `duration` | `number` | Non | `500` | Durée de la transition de chaque enfant en ms |
| `direction` | `'up' \| 'down' \| 'left' \| 'right' \| 'none'` | Non | `'up'` | Direction du déplacement d'entrée |
| `distance` | `number` | Non | `20` | Distance de translation en px |
| `className` | `string` | Non | — | Classe CSS du conteneur englobant |

```tsx
"use client";

import { StaggerChildren } from "@/components/animations/StaggerChildren";

export default function TagList() {
  return (
    <StaggerChildren staggerDelay={120} direction="up" duration={500} distance={28}>
      {["!lurk", "!duel", "SUB", "RAID"].map((t) => (
        <div key={t}>{t}</div>
      ))}
    </StaggerChildren>
  );
}
```

⚠️ Dépend directement de `FadeIn` (`components/animations/FadeIn.tsx`). L'animation se déclenche au montage (comme `FadeIn`), pas au scroll. Pas de directive `"use client"` propre.

## Tilt

Incline son contenu selon quatre modes : `static` (angle fixe), `pendulum` (va-et-vient sinusoïdal continu), `sweep` (un seul trajet d'un angle à un autre, puis figé) et `spin` (rotation continue en boucle). Le calcul tourne sur `requestAnimationFrame` et écrit directement `style.transform` via une ref (sans passer par un state React à chaque frame), et respecte `prefers-reduced-motion` en figeant l'angle final sans animer.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | Oui | — | Contenu incliné |
| `mode` | `'static' \| 'pendulum' \| 'sweep' \| 'spin'` | Non | `'static'` | Mode d'inclinaison/animation |
| `angle` | `number` | Non | `0` | Angle fixe (mode `static`) ou angle de départ (mode `spin`) |
| `angleFrom` | `number` | Non | `-5` | Borne basse du trajet (`pendulum`/`sweep`) |
| `angleTo` | `number` | Non | `5` | Borne haute du trajet (`pendulum`/`sweep`) |
| `turns` | `number` | Non | `1` | Nombre de tours par boucle en mode `spin` (1 = 360°) |
| `direction` | `'cw' \| 'ccw'` | Non | `'cw'` | Sens de rotation en mode `spin` |
| `speed` | `number` | Non | `30` | Vitesse en degrés/seconde (unifie les trois modes animés) |
| `className` | `string` | Non | — | Classe CSS du conteneur |
| `style` | `CSSProperties` | Non | — | Styles inline fusionnés sur le conteneur |

```tsx
import { Tilt } from "@/components/animations/Tilt";

export default function SpinningIcon() {
  return (
    <Tilt mode="spin" speed={90} direction="cw">
      <span>⚙️</span>
    </Tilt>
  );
}
```

```tsx
import { Tilt } from "@/components/animations/Tilt";

export default function PendulumIcon() {
  return (
    <Tilt mode="pendulum" angleFrom={-8} angleTo={8} speed={20}>
      <span>🔔</span>
    </Tilt>
  );
}
```

⚠️ Contient déjà `"use client"`. En mode `sweep`, l'animation ne se rejoue pas automatiquement une fois terminée ; pour la rejouer, il faut remonter le composant (ex. changer sa prop `key`). Composable : des `Tilt` peuvent être imbriqués pour combiner les effets (ex. `pendulum` contenant un `static`).

## TypeWriter

Affiche un texte lettre par lettre à intervalle régulier (`setInterval`), façon machine à écrire. La direction `right` révèle le texte depuis la fin plutôt que depuis le début.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `text` | `string` | Oui | — | Texte complet à révéler progressivement |
| `speed` | `number` | Non | `1000` | Délai entre chaque caractère en ms |
| `direction` | `'left' \| 'right'` | Non | `'left'` | Sens de révélation du texte |
| `className` | `string` | Non | — | Classe CSS du conteneur |

```tsx
"use client";

import { TypeWriter } from "@/components/animations/TypeWriter";

export default function Intro() {
  return <TypeWriter text="Bienvenue sur CatBut" speed={80} direction="left" />;
}
```

⚠️ La valeur par défaut de `speed` (`1000` ms/caractère) est très lente pour un usage typique de machine à écrire — pensez à réduire cette valeur (ex. `50`–`100`) pour un rendu naturel. Pas de directive `"use client"` propre.
