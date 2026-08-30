# Documentation des composants — CatBut Front Component Library

Ce dossier documente l'usage de tous les composants React/TypeScript de ce projet Next.js : props, exemples d'import/usage, et avertissements sur les comportements ou dépendances particulières (Context, `"use client"`, etc.).

Chaque fiche est rédigée à partir du code source réel (pas de props inventées) et, quand une page de démo existe dans [app/](../app), s'appuie dessus pour des exemples concrets. Tu peux aussi lancer `npm run dev` et ouvrir les pages `/animations`, `/buttons`, `/cards`, etc. pour voir chaque composant rendu en direct.

## Sommaire

| Fichier | Contenu |
|---|---|
| [components/buttons.md](components/buttons.md) | `Button`, `Checkbox`, `Toggle`, `Dropdown`, `Disclosure`, `Badge`, `Tooltip` |
| [components/inputs.md](components/inputs.md) | `Input`, `Radio` *(non implémenté)*, `Select`, `Textarea`, `Avatar` |
| [components/cards.md](components/cards.md) | `Blockpad`, `Card`, `CodeBlock`, `EmptyState`, `KeyValueList`, `Stat` |
| [components/navigation.md](components/navigation.md) | `NavBar`, `Table`, `Tabs`, `Skeleton` |
| [components/animations.md](components/animations.md) | `Carousel`, `CountUp`, `FadeIn`, `FadeOut`, `FlipAny`, `InfiniteScroll`, `Modal`, `Parallax`, `Pulse`, `ScrollContainer`, `ScrollReveal`, `StaggerChildren`, `Tilt`, `TypeWriter` |
| [components/videos.md](components/videos.md) | `VideoContext`/`VideoProvider` + `VideoPlayer` et tous ses contrôles (`PlayPause`, `Mute`, `Next`/`Prev`, `ProgressBar`, `Quality`, `Speed`, `Time`, `Volume`, `Fullscreen`) |
| [components/calendar.md](components/calendar.md) | `Calendar`, `CalendarNav`, `CalendarCell`, hook `useCalendar` |
| [components/device.md](components/device.md) | `DeviceFrame` + barres desktop (`macOS`/`Windows`/`Generic`) et chrome mobile (`iOS`/`Android`) |
| [components/linktree.md](components/linktree.md) | `ClanBadge`, `GrimClan`, `StarrySky` (composants thématiques d'une page de liens) |
| [components/misc-et-contexts.md](components/misc-et-contexts.md) | `NeonPrimitives`, `NeonSigns`, `Header`/`Footer` *(non implémentés)*, providers globaux `ThemeProvider`/`useTheme`, `LanguageProvider`/`useLanguage`, `ToastProvider`/`useToast` |

## Conventions utilisées dans ces fiches

- **Import** : chaque exemple respecte le style d'export réel du fichier — la plupart des composants de ce projet utilisent des **exports nommés** (`export function Button`), pas de `export default`. Vérifie toujours la ligne d'import donnée dans la fiche plutôt que de supposer un `export default`.
- **Props** : les tableaux ne listent que ce qui existe réellement dans le code (interfaces/types TypeScript des fichiers `components/`). Rien n'est extrapolé.
- **⚠️ Notes** : signalent les dépendances à un Context (`ThemeContext`, `LanguageContext`, `VideoContext`), le besoin de `"use client"`, un state interne non contrôlable, ou un comportement surprenant repéré dans le code (ex. prop déclarée mais non utilisée, fichier vide, etc.).
- **Composants non implémentés** : `components/inputs/Radio.tsx`, `layout/Header.tsx` et `layout/Footer.tsx` sont des fichiers vides dans l'état actuel du repo — ils sont listés pour mémoire dans les fiches concernées plutôt qu'omis silencieusement.

## Architecture générale

- **`components/`** — composants réutilisables, organisés par famille (un sous-dossier par catégorie).
- **`app/*/page.tsx`** — pages de démo Next.js (App Router), une par famille de composants, utilisées comme source des exemples d'usage.
- **`context/`** — providers React globaux (thème, langue, toasts, lecteur vidéo) montés dans [app/layout.tsx](../app/layout.tsx).
- **`hooks/`** — hooks partagés (`useCalendar`, `useNotepad`) ; `hooks/theme.ts` et `hooks/lang.ts` sont vides, les hooks `useTheme`/`useLanguage` réels vivent dans `context/`.
- **`lib/`** — utilitaires (icônes Lucide via `lib/icons.ts`, couleurs, dates, logique calendrier).

## Comment contribuer à cette doc

Si tu ajoutes ou modifies un composant :
1. Mets à jour le tableau de props de la fiche correspondante (ou crée une nouvelle section si c'est un nouveau composant).
2. Vérifie que l'exemple d'import correspond au style d'export réel (nommé vs. `default`).
3. Ajoute une note ⚠️ si le composant introduit une nouvelle dépendance à un Context ou un comportement non évident.
