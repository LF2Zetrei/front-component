# CatBut — Front Component Library

Bibliothèque de composants React/TypeScript pour Next.js (App Router) : boutons, cartes, champs de formulaire, animations, lecteur vidéo, calendrier, maquettes d'appareils, etc. Le projet sert à la fois de **librairie de composants réutilisables** (`components/`) et de **hub de démonstration** — chaque famille de composants a sa propre page de test sous `app/`, toutes accessibles depuis la page d'accueil (`/`).

## Stack technique

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19 · TypeScript 5
- [Tailwind CSS](https://tailwindcss.com) 4 (via `@tailwindcss/postcss`)
- [lucide-react](https://lucide.dev) pour les icônes
- ESLint (config `eslint-config-next`)

## Démarrage depuis un clone

Prérequis : Node.js (version compatible avec Next.js 16 / React 19) et npm.

```bash
git clone git@github.com:LF2Zetrei/front-component.git
cd front-component
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) : la page d'accueil liste toutes les pages de démo, groupées par catégorie (Animations, UI components, Data display, Layout & media, Theme & demos), chaque carte pointant vers `/animations`, `/buttons`, `/cards`, etc.

Autres scripts disponibles (`package.json`) :

```bash
npm run build   # build de production
npm run start   # sert le build de production
npm run lint    # lint ESLint
```

## Contenu du projet

| Dossier | Contenu |
|---|---|
| [`app/`](app) | Pages Next.js (App Router) — une route de démo par famille de composants, plus [`app/layout.tsx`](app/layout.tsx) qui monte les providers globaux. |
| [`components/`](components) | Les composants réutilisables eux-mêmes, un sous-dossier par famille (`animations/`, `buttons/`, `cards/`, `inputs/`, `videos/`, `calendar/`, `device/`, `navBars/`, `Tabs/`, `linktree/`, `Images/`, `badges/`, `tooltips/`...). |
| [`context/`](context) | Providers React globaux : thème (`ThemeContext`), langue (`LanguageContext`), notifications (`ToastContext`), lecteur vidéo (`VideoContext`). |
| [`hooks/`](hooks) | Hooks partagés (`useCalendar`, `useNotepad`). |
| [`layout/`](layout) | Composants de layout de page (`Header`, `Footer`). |
| [`lib/`](lib) | Utilitaires : icônes (`icons.ts`), couleurs (`colors.ts`), dates (`time.ts`), logique calendrier (`calendar.ts`). |
| [`locales/`](locales) | Textes traduits consommés via `LanguageContext`. |
| [`shared/`](shared) / [`types/`](types) | Définitions de thèmes et types partagés (`themes.ts`). |
| [`docs/`](docs) | Documentation détaillée d'usage de chaque composant (voir ci-dessous). |

L'alias d'import `@/*` pointe vers la racine du projet (`tsconfig.json`), donc tous les imports internes s'écrivent `@/components/...`, `@/context/...`, etc.

## Composants : comment les utiliser

Le projet compte une dizaine de familles de composants (~70 composants au total). Pour chaque composant, la documentation détaillée indique le **style d'import réel** (export nommé vs. `default`), le **tableau des props**, un **exemple d'usage** en TSX, et des **avertissements** sur les dépendances (Context requis, `"use client"`, state interne, comportements particuliers) :

| Famille | Documentation | Démo live |
|---|---|---|
| Boutons, badges, tooltips | [`docs/components/buttons.md`](docs/components/buttons.md) | `/buttons`, `/checkbox`, `/disclosure`, `/ui` |
| Champs de formulaire & avatar | [`docs/components/inputs.md`](docs/components/inputs.md) | `/inputs`, `/textarea`, `/avatar` |
| Cartes | [`docs/components/cards.md`](docs/components/cards.md) | `/cards`, `/codeblock`, `/emptystate`, `/keyvaluelist`, `/stat` |
| Navigation, tableaux, onglets | [`docs/components/navigation.md`](docs/components/navigation.md) | `/navbars`, `/table`, `/skeleton` |
| Animations | [`docs/components/animations.md`](docs/components/animations.md) | `/animations`, `/tilt` |
| Lecteur vidéo | [`docs/components/videos.md`](docs/components/videos.md) | `/videos` |
| Calendrier | [`docs/components/calendar.md`](docs/components/calendar.md) | — |
| Maquettes d'appareils | [`docs/components/device.md`](docs/components/device.md) | `/device` |
| Linktree thématique | [`docs/components/linktree.md`](docs/components/linktree.md) | `/linktree` |
| Décoratifs, layout, contexts globaux | [`docs/components/misc-et-contexts.md`](docs/components/misc-et-contexts.md) | `/colors` |

👉 Voir [`docs/README.md`](docs/README.md) pour le sommaire complet et les conventions suivies dans ces fiches.

**Import rapide d'un composant** — la plupart des composants sont exportés en **export nommé** (pas de `export default`) :

```tsx
import { Button } from "@/components/buttons/Button"
import { Input } from "@/components/inputs/Inputs"
import { Card } from "@/components/cards/Card"

export function Example() {
  return (
    <Card>
      <Input label="Email" placeholder="nom@exemple.com" />
      <Button variant="primary">Valider</Button>
    </Card>
  )
}
```

⚠️ Beaucoup de composants dépendent des providers globaux montés dans [`app/layout.tsx`](app/layout.tsx) (`ThemeProvider`, `LanguageProvider`, `ToastProvider`) — ils doivent être rendus sous ces providers pour fonctionner (thème, traductions, toasts). Voir [`docs/components/misc-et-contexts.md`](docs/components/misc-et-contexts.md) pour le détail.

## Pour aller plus loin

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Déploiement Next.js](https://nextjs.org/docs/app/building-your-application/deploying) (ex. via [Vercel](https://vercel.com/new))
