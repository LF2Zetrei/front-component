# Calendrier

Cette famille de composants fournit un calendrier complet (vues jour, semaine en heures, semaine en jours, année) avec gestion d'événements, positionnement pixel des créneaux, et navigation.

Architecture :

- **`Calendar`** — composant racine. Orchestre les 4 sous-vues internes (`DayView`, `WeekHoursView`, `WeekDaysView`, `YearView`) selon la prop `mode`, prépare les événements (découpe minuit + filtrage sur la plage visible) et délègue le rendu des cases à `CalendarCell`.
- **`CalendarNav`** — barre de navigation autonome (précédent / aujourd'hui / suivant, label de période, sélecteur de mode). Volontairement découplée de `Calendar` pour être positionnée librement par le parent (header de page, sidebar, etc.).
- **`CalendarCell`** — cellule unitaire, dont le rendu change selon `type` (`hour`, `day`, `month`, `year`). Exportée séparément pour être réutilisée hors de `Calendar` (ex : mini-calendrier de sélection de date).
- **`useCalendar`** — hook qui centralise l'état de navigation (date courante, mode, plage visible, label) et les actions associées (`next`, `prev`, `goTo`, `goToToday`, `setMode`).

⚠️ Tous ces composants dépendent de `lib/calendar.ts` (types `CalendarMode`, `CalendarEvent`, `CalendarRange`, utilitaires de date, découpe des événements à minuit, positionnement pixel) et du contexte `ThemeContext` (`@/context/ThemeContext`) pour le thème visuel. Ils ne dépendent pas de `lib/time.ts` (ce fichier n'expose qu'un utilitaire `SStoMSS` de formatage de secondes, sans lien avec le calendrier).

---

## Calendar

Composant racine du calendrier. Affiche l'une des 4 vues (`day`, `week-hours`, `week-days`, `year`) selon la prop `mode`, place les événements dans la grille correspondante et gère leur découpe automatique lorsqu'ils chevauchent minuit (via `prepareEvents` de `lib/calendar.ts`).

Composant générique `Calendar<T>` où `T` est le type des données custom attachées à chaque événement via `CalendarEvent<T>['meta']`.

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `mode` | `CalendarMode` (`'day' \| 'week-hours' \| 'week-days' \| 'year'`) | Oui | — | Vue à afficher. |
| `currentDate` | `Date` | Oui | — | Date de référence (pivot) affichée par la vue courante. |
| `range` | `CalendarRange` (`{ start: Date; end: Date }`) | Oui | — | Plage visible ; sert à filtrer/découper les événements passés dans `events`. |
| `events` | `CalendarEvent<T>[]` | Non | `[]` | Événements à afficher. Découpés automatiquement à minuit et filtrés sur `range` par le composant. |
| `renderCell` | `(args: { date: Date; events: CalendarEvent<T>[]; isToday: boolean }) => ReactNode` | Non | — | Render-prop pour personnaliser le contenu d'une case sans réécrire `CalendarCell`. Utilisé uniquement par la vue `day` (`DayView`). |
| `hourHeight` | `number` | Non | `60` | Hauteur en pixels d'une heure dans les vues à positionnement pixel (`day`, `week-hours`). `60` ≈ 1px/minute. |
| `onCellClick` | `(date: Date) => void` | Non | — | Callback au clic sur une case (heure, jour ou mois selon la vue). |
| `className` | `string` | Non | — | Classe CSS appliquée au conteneur racine. |
| `style` | `CSSProperties` | Non | — | Styles inline appliqués au conteneur racine. |

### Exemple d'usage

```tsx
"use client"
import { Calendar } from "@/components/calendar/Calendar"
import { CalendarNav } from "@/components/calendar/CalendarNav"
import { useCalendar } from "@/hooks/useCalendar"
import { CalendarEvent } from "@/lib/calendar"

type EventMeta = { streamerId: string }

const events: CalendarEvent<EventMeta>[] = [
  {
    id: "evt-1",
    title: "Stream CatBut",
    start: new Date("2026-08-04T18:00:00"),
    end: new Date("2026-08-04T20:30:00"),
    color: "#7c5cff",
    meta: { streamerId: "abc123" },
  },
]

export default function CalendarPage() {
  const cal = useCalendar("week-days", new Date())

  return (
    <div>
      <CalendarNav
        label={cal.label}
        mode={cal.mode}
        onPrev={cal.prev}
        onNext={cal.next}
        onToday={cal.goToToday}
        onModeChange={cal.setMode}
      />

      <Calendar
        mode={cal.mode}
        currentDate={cal.currentDate}
        range={cal.range}
        events={events}
        hourHeight={56}
        onCellClick={(date) => console.log("Case cliquée :", date)}
      />
    </div>
  )
}
```

⚠️ Aucune page de démo dédiée n'existe actuellement dans `app/` pour ce composant — l'exemple ci-dessus est représentatif de l'usage prévu (association avec `useCalendar` et `CalendarNav`) mais n'est pas extrait d'un fichier réel du dépôt.

---

## CalendarNav

Barre de navigation du calendrier : boutons précédent / aujourd'hui / suivant, label de la période courante, et sélecteur de mode optionnel. Volontairement indépendante de `Calendar` afin de pouvoir être placée n'importe où dans la mise en page (header, sidebar…) sans layout imposé. S'appuie sur le composant `Button` (`@/components/buttons/Button`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `label` | `string` | Oui | — | Libellé de la période courante affiché au centre (ex. généré par `useCalendar().label`). |
| `mode` | `CalendarMode` | Oui | — | Mode actif, utilisé pour surligner le bouton correspondant dans le sélecteur. |
| `availableModes` | `CalendarMode[]` | Non | `['day', 'week-hours', 'week-days', 'year']` | Liste des modes proposés dans le sélecteur. |
| `onPrev` | `() => void` | Oui | — | Callback du bouton "précédent". |
| `onNext` | `() => void` | Oui | — | Callback du bouton "suivant". |
| `onToday` | `() => void` | Oui | — | Callback du bouton "Aujourd'hui". |
| `onModeChange` | `(mode: CalendarMode) => void` | Non | — | Callback de changement de mode. Si absent, le sélecteur de mode n'est pas rendu du tout. |
| `className` | `string` | Non | — | Classe CSS appliquée au conteneur. |
| `style` | `CSSProperties` | Non | — | Styles inline appliqués au conteneur. |

### Exemple d'usage

```tsx
"use client"
import { CalendarNav } from "@/components/calendar/CalendarNav"
import { useCalendar } from "@/hooks/useCalendar"

export default function CalendarHeader() {
  const cal = useCalendar("day")

  return (
    <CalendarNav
      label={cal.label}
      mode={cal.mode}
      availableModes={["day", "week-days", "year"]}
      onPrev={cal.prev}
      onNext={cal.next}
      onToday={cal.goToToday}
      onModeChange={cal.setMode}
    />
  )
}
```

⚠️ Les libellés des modes (`MODE_LABELS`) sont codés en dur en français ("Jour", "Semaine / heures", "Semaine / jours", "Année") — il n'y a pas de mécanisme d'i18n configurable via les props.

---

## CalendarCell

Cellule unitaire du calendrier. Son apparence change intégralement selon `type` :

- `hour` — case avec label d'heure affiché en haut à gauche, barre "heure courante" optionnelle ; utilisée par la vue jour (positionnement pixel des événements en overlay, géré par le parent).
- `day` — case avec le numéro du jour dans un badge rond, et jusqu'à 3 points indicateurs d'événements.
- `month` — case plus grande avec le nom du mois, jusqu'à 2 événements affichés en étiquette (+ compteur si plus).
- `year` (défaut si `type` ne correspond à aucun des cas précédents) — case avec le numéro de l'année, jusqu'à 4 points indicateurs d'événements.

Exportée séparément de `Calendar` afin d'être réutilisable dans d'autres contextes (ex. mini-calendrier de sélection de date dans un formulaire).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `type` | `CalendarCellType` (`'hour' \| 'day' \| 'month' \| 'year'`) | Oui | — | Détermine la forme et le contenu rendus. |
| `label` | `string` | Non | — | Texte affiché dans la case ("14:00", "23", "Juin", "2026"…). |
| `isToday` | `boolean` | Non | `false` | Met en avant la case comme étant "aujourd'hui" (fond, bordure, gras selon le type). |
| `isSelected` | `boolean` | Non | `false` | Applique un fond de sélection plus marqué que `isToday`. |
| `isOutOfRange` | `boolean` | Non | `false` | Grise le label — utilisé pour les jours d'un autre mois dans la vue mensuelle. |
| `isCurrent` | `boolean` | Non | `false` | Affiche une ligne "heure courante" — utilisé uniquement en vue `hour`/`day`. |
| `events` | `CalendarEvent[]` | Non | `[]` | Événements déjà filtrés/splittés à afficher dans cette case (points ou étiquettes selon le type). |
| `height` | `number` | Non | — (hauteur naturelle) | Hauteur en pixels de la case, utilisée pour la vue heure à positionnement pixel. |
| `onClick` | `() => void` | Non | — | Callback au clic sur la case. |
| `className` | `string` | Non | — | Classe CSS appliquée à la case. |
| `style` | `CSSProperties` | Non | — | Styles inline appliqués à la case. |
| `children` | `ReactNode` | Non | — | Contenu additionnel rendu à l'intérieur de la case (ex. overlay d'événements positionnés par le parent). |

### Exemple d'usage

```tsx
"use client"
import { CalendarCell } from "@/components/calendar/CalendarCell"
import { isToday } from "@/lib/calendar"

export function MiniDatePicker({ days, selected, onSelect }: {
  days: Date[]
  selected: Date
  onSelect: (d: Date) => void
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
      {days.map((day, i) => (
        <CalendarCell
          key={i}
          type="day"
          label={day.getDate().toString()}
          isToday={isToday(day)}
          isSelected={day.getTime() === selected.getTime()}
          onClick={() => onSelect(day)}
        />
      ))}
    </div>
  )
}
```

⚠️ Le rendu dépend directement des couleurs du thème (`useTheme()` / `@/context/ThemeContext`) — les couleurs des points/étiquettes d'événements utilisent `event.color` s'il est fourni, sinon la couleur `primary` du thème actif.

---

## useCalendar

Hook qui centralise l'état de navigation du calendrier (date de référence, mode, plage visible) ainsi que les actions de navigation associées. Défini dans `hooks/useCalendar.ts`, il s'appuie sur les utilitaires de `lib/calendar.ts` (`startOfDay`, `startOfWeek`, `startOfYear`, `addDays`, `addYears`, etc.) pour calculer la plage (`range`), le libellé (`label`) et les déplacements (`next`/`prev`).

### Signature

```ts
function useCalendar(
  initialMode?: CalendarMode,
  initialDate?: Date
): UseCalendarReturn
```

### Paramètres

| Paramètre | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `initialMode` | `CalendarMode` | Non | `'month'` (normalisé en `'week-days'`) | Mode initial du calendrier. |
| `initialDate` | `Date` | Non | `new Date()` | Date de référence initiale. |

### Valeur de retour (`UseCalendarReturn`)

| Champ | Type | Description |
|---|---|---|
| `currentDate` | `Date` | Date de référence (pivot) de la vue courante. |
| `range` | `CalendarRange` | Plage visible (`start`/`end`) calculée selon `mode` et `currentDate` — à utiliser pour déclencher un fetch BDD lors de la navigation. |
| `next` | `() => void` | Avance d'une unité (jour, semaine ou année selon `mode`). |
| `prev` | `() => void` | Recule d'une unité selon `mode`. |
| `goTo` | `(date: Date) => void` | Va directement à une date donnée. |
| `goToToday` | `() => void` | Revient à la date du jour. |
| `mode` | `CalendarMode` | Mode courant. |
| `setMode` | `(mode: CalendarMode) => void` | Change le mode d'affichage. |
| `label` | `string` | Libellé de la période courante, formaté en français (ex. "lundi 4 août 2026", "4–10 août 2026", "2026"). |

### Exemple d'usage

```tsx
"use client"
import { useCalendar } from "@/hooks/useCalendar"
import { Calendar } from "@/components/calendar/Calendar"
import { CalendarNav } from "@/components/calendar/CalendarNav"

export default function EventsCalendar() {
  const { currentDate, range, mode, label, next, prev, goToToday, setMode } = useCalendar("week-hours")

  // range.start / range.end peuvent être utilisés pour fetch les
  // événements correspondants côté serveur à chaque navigation.

  return (
    <>
      <CalendarNav
        label={label}
        mode={mode}
        onPrev={prev}
        onNext={next}
        onToday={goToToday}
        onModeChange={setMode}
      />
      <Calendar mode={mode} currentDate={currentDate} range={range} />
    </>
  )
}
```

⚠️ Points d'attention :
- `initialMode` accepte littéralement la valeur `'month'` en TypeScript (via un cast interne), mais `'month'` **n'existe pas** dans le type `CalendarMode` (`'day' | 'week-hours' | 'week-days' | 'year'`) — le hook la normalise silencieusement en `'week-days'`. Préférer passer directement `'week-days'`.
- `label` est généré avec la locale codée en dur `'fr-FR'` (`date.toLocaleDateString('fr-FR', …)`) — pas de prop pour changer la locale.
- `range` doit être recalculée et repassée à `Calendar` à chaque navigation ; c'est elle qui pilote le filtrage/découpe des événements (`prepareEvents` dans `lib/calendar.ts`).
