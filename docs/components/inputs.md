# Champs de formulaire et avatar

Cette page documente la famille de composants de saisie et l'avatar du projet CatBut : `Input`, `Radio`, `Select`, `Textarea` et `Avatar`. Tous sont des composants client (`'use client'`) qui consomment le thème courant via `useTheme()` et exposent, quand c'est pertinent, les attributs HTML natifs de l'élément sous-jacent.

## Input

**Fichier :** `components/inputs/Inputs.tsx` — export **nommé** `Input`.

Champ de saisie texte générique construit sur `<input>`. Gère un label, des messages d'erreur/succès/aide, trois variantes visuelles, trois tailles, des icônes gauche/droite, et un mode mot de passe avec bascule de visibilité intégrée. Accepte tous les attributs natifs de `InputHTMLAttributes<HTMLInputElement>` (sauf `size`, redéfini par le composant) via le spread `...rest` — `type`, `value`, `onChange`, `disabled`, `readOnly`, `min`, `max`, `placeholder`, etc. passent donc directement.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `label` | `string` | Non | — | Libellé affiché au-dessus du champ. |
| `error` | `string` | Non | — | Message d'erreur affiché sous le champ ; force aussi une bordure rouge (`theme.danger`) et masque le `hint`. |
| `success` | `boolean` | Non | — | Force une bordure verte (`theme.success`) ; n'affiche pas de message. |
| `hint` | `string` | Non | — | Texte d'aide affiché sous le champ, seulement si `error` est absent. |
| `variant` | `'default' \| 'outlined' \| 'ghost'` | Non | `'default'` | Style visuel du champ (fond + bordure). |
| `size` | `'sm' \| 'md' \| 'lg'` | Non | `'md'` | Taille du champ (police, hauteur, padding, taille des icônes). |
| `icon` | `IconName` | Non | — | Icône affichée à gauche (via `getIcon`). |
| `iconRight` | `IconName` | Non | — | Icône affichée à droite. Ignorée si `isPassword` est actif (l'icône œil prend le dessus). |
| `isPassword` | `boolean` | Non | `false` | Active le mode mot de passe : force `type="password"`/`"text"` et affiche une icône œil cliquable pour basculer la visibilité. |
| `className` | `string` | Non | — | Classe CSS supplémentaire, ajoutée à `catbut-input`. |
| `style` | `CSSProperties` | Non | — | Styles inline fusionnés en dernier (peuvent surcharger la variante). |
| `disabled` | `boolean` | Non | — | Désactive le champ (hérité de `InputHTMLAttributes`). |
| `...rest` | `InputHTMLAttributes<HTMLInputElement>` (sans `size`) | Non | — | Tout autre attribut natif (`type`, `value`, `onChange`, `placeholder`, `min`, `max`, `readOnly`, …). |

Exemple d'usage réaliste — formulaire d'inscription en pattern contrôlé, avec validation à la soumission :

```tsx
import { useState } from "react"
import { Input } from "@/components/inputs/Inputs"

export function SignupForm() {
  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const emailError = submitted && !email.includes("@") ? "Adresse email invalide" : undefined
  const usernameError = submitted && username.length < 3 ? "3 caractères minimum" : undefined

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
      <Input
        icon="User"
        label="Nom d'utilisateur"
        placeholder="@pseudo"
        hint="Entre 3 et 20 caractères"
        value={username}
        onChange={(e) => { setUsername(e.target.value); setSubmitted(false) }}
        error={usernameError}
        success={submitted && username.length >= 3}
      />
      <Input
        icon="Mail"
        label="Email"
        type="email"
        placeholder="nom@exemple.com"
        value={email}
        onChange={(e) => { setEmail(e.target.value); setSubmitted(false) }}
        error={emailError}
      />
      <Input
        isPassword
        label="Mot de passe"
        placeholder="••••••••"
        hint="8 caractères minimum"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </form>
  )
}
```

⚠️ `Input` est un composant **contrôlé si et seulement si l'appelant fournit `value` + `onChange`** — sans `onChange`, un `value` fourni rendrait le champ en lecture seule côté React (avertissement console). Le composant démontre les deux usages : contrôlé (`value`/`onChange`) et non contrôlé (`defaultValue`).

⚠️ `isPassword` gère un état interne (`useState(showPassword)`) pour la visibilité du mot de passe ; ce state n'est pas exposé au parent et ignore toute valeur passée dans `iconRight`.

⚠️ La prop `size` du composant (taille visuelle `'sm'|'md'|'lg'`) masque l'attribut natif `size` de `<input>` (nombre de caractères visibles) — celui-ci est explicitement omis du type (`Omit<..., 'size'>`) et ne peut pas être passé.

⚠️ Aucune association explicite `<label htmlFor>` / `id` n'est faite entre le `<label>` et le `<input>` — pour une accessibilité complète, pensez à passer un `id` cohérent si nécessaire (non géré automatiquement par le composant).

## Radio

**Fichier :** `components/inputs/Radio.tsx`

⚠️ Ce fichier est actuellement **vide** — le composant `Radio` n'est pas implémenté (aucun export, aucune logique). Aucune page de démo ni aucun usage n'existe ailleurs dans le projet. Cette section sera à compléter dès que le composant sera développé.

## Select

**Fichier :** `components/inputs/Select.tsx` — export **nommé** `Select` (composant générique `Select<T extends string = string>`).

Menu déroulant de sélection, construit au-dessus de `Dropdown` (`components/buttons/DropDown.tsx`) : le déclencheur affiche la valeur sélectionnée (ou un placeholder) et un chevron qui pivote à l'ouverture, le panneau liste les options cliquables. Le composant est **entièrement contrôlé** : il n'a pas d'état interne pour la valeur sélectionnée.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `options` | `SelectOption<T>[]` (`{ value: T; label: string; disabled?: boolean }`) | Oui | — | Liste des options affichées dans le panneau. |
| `value` | `T \| null` | Oui | — | Valeur actuellement sélectionnée (état contrôlé par le parent). |
| `onChange` | `(value: T) => void` | Oui | — | Appelé au clic sur une option non désactivée. |
| `placeholder` | `string` | Non | `'Sélectionner...'` | Texte affiché quand aucune option ne correspond à `value`. |
| `disabled` | `boolean` | Non | `false` | Désactive le déclencheur (opacité réduite, curseur `not-allowed`). |
| `className` | `string` | Non | — | Classe CSS appliquée au wrapper `Dropdown`. |
| `style` | `CSSProperties` | Non | — | Styles inline fusionnés sur le wrapper (`width: '100%'` par défaut). |

Exemple d'usage réaliste — sélection contrôlée avec `useState` :

```tsx
import { useState } from "react"
import { Select, SelectOption } from "@/components/inputs/Select"

const roleOptions: SelectOption<'admin' | 'mod' | 'viewer'>[] = [
  { value: 'admin', label: 'Admin' },
  { value: 'mod', label: 'Modérateur' },
  { value: 'viewer', label: 'Spectateur' },
  { value: 'banned', label: 'Banni', disabled: true } as SelectOption<any>,
]

export function RoleSelect() {
  const [role, setRole] = useState<'admin' | 'mod' | 'viewer' | null>(null)

  return (
    <Select
      options={roleOptions}
      value={role}
      onChange={setRole}
      placeholder="Choisir un rôle…"
    />
  )
}
```

⚠️ `Select` n'accepte **ni `label`, ni `error`, ni `hint`** contrairement à `Input`/`Textarea` — pour un formulaire cohérent, il faut entourer `Select` d'un `<label>` et de messages d'aide/erreur maison.

⚠️ Étant construit sur `Dropdown`, il hérite de son comportement d'ouverture/fermeture au clic extérieur (`closeOnOutsideClick`, par défaut activé côté `Dropdown`) ; pas de navigation clavier (flèches, `Home`/`End`) implémentée explicitement dans `Select`.

⚠️ Composant strictement contrôlé : `value`/`onChange` sont obligatoires (pas de `defaultValue`), il n'y a donc pas de state interne à synchroniser.

## Textarea

**Fichier :** `components/inputs/TextArea.tsx` — export **nommé** `Textarea`.

Zone de texte multi-lignes, pendant de `Input` pour le texte long (templates de commandes, messages, descriptions). Même famille de props (`label`, `error`, `success`, `hint`, `variant`) mais puise ses couleurs dans `theme.components.textarea` (et non directement dans `theme` comme `Input`). Accepte tous les attributs natifs de `TextareaHTMLAttributes<HTMLTextAreaElement>` (sauf `size`) via `...rest`.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `label` | `string` | Non | — | Libellé affiché au-dessus du champ. |
| `error` | `string` | Non | — | Message d'erreur sous le champ ; force une bordure rouge et masque `hint`. |
| `success` | `boolean` | Non | — | Force une bordure verte. |
| `hint` | `string` | Non | — | Texte d'aide, affiché seulement si `error` est absent. |
| `variant` | `'default' \| 'outlined' \| 'ghost'` | Non | `'default'` | Style visuel (fond + bordure). |
| `resizable` | `boolean` | Non | `false` | Autorise le redimensionnement manuel (`resize: vertical`) ; désactivé par défaut pour ne pas casser une grille de formulaire. |
| `className` | `string` | Non | — | Classe CSS ajoutée à `catbut-input`. |
| `style` | `CSSProperties` | Non | — | Styles inline fusionnés en dernier. |
| `rows` | `number` | Non | `4` | Nombre de lignes visibles (attribut natif, valeur par défaut définie par le composant). |
| `...rest` | `TextareaHTMLAttributes<HTMLTextAreaElement>` (sans `size`) | Non | — | Tout autre attribut natif (`value`, `onChange`, `placeholder`, `disabled`, `maxLength`, …). |

Exemple d'usage réaliste — éditeur de template contrôlé, non redimensionnable :

```tsx
import { useState } from "react"
import { Textarea } from "@/components/inputs/TextArea"

export function ResponseTemplateField() {
  const [value, setValue] = useState("")

  return (
    <Textarea
      label="Template de réponse"
      hint="Tokens disponibles : {user}, {target}, {amount}, {game}"
      placeholder="⚔️ {user} défie {target} pour {amount} points !"
      rows={3}
      resizable={false}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}
```

⚠️ `resizable` vaut `false` par défaut (contrairement à un `<textarea>` HTML natif qui est redimensionnable par défaut) — pensez à l'activer explicitement si le champ doit pouvoir être agrandi par l'utilisateur.

⚠️ Composant sans state interne : entièrement piloté par `value`/`onChange` (contrôlé) ou `defaultValue` (non contrôlé), comme un `<textarea>` natif classique.

⚠️ Les couleurs viennent de `theme.components.textarea.*` (surface, border, text, danger, success, textMuted, primary) — un thème qui ne définit pas cette section fera planter le rendu (accès direct sans garde `?.`).

## Avatar

**Fichier :** `components/Images/Avatar.tsx` — export **nommé** `Avatar` (avec le type `AvatarSize` exporté).

Cercle d'avatar avec image (`src`) ou repli textuel (`fallback`, 1-2 lettres) sur fond dégradé issu du thème (`theme.primaryGradient`). Purement présentationnel, sans state interne.

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `src` | `string` | Non | — | URL de l'image affichée. Si absent, le `fallback` textuel est affiché. |
| `fallback` | `string` | Non | — | Texte de repli (typiquement les initiales) ; seuls les 2 premiers caractères sont affichés, en majuscules. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | Non | `'md'` | Diamètre du cercle : `sm`=28px, `md`=36px, `lg`=46px, `xl`=96px. |
| `className` | `string` | Non | — | Classe CSS appliquée au conteneur. |
| `style` | `CSSProperties` | Non | — | Styles inline fusionnés en dernier. |

Exemple d'usage réaliste — ligne d'utilisateur dans une liste :

```tsx
import { Avatar } from "@/components/Images/Avatar"

const users = [
  { fallback: "ZS", name: "ZeldaStreamer", role: "Admin", src: undefined },
  { fallback: "PN", name: "PurpleNova", role: "Mod", src: "https://i.pravatar.cc/150?u=purplenova" },
]

export function UserList() {
  return (
    <div>
      {users.map((u) => (
        <div key={u.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar size="md" src={u.src} fallback={u.fallback} />
          <div>
            <div>{u.name}</div>
            <div>{u.role}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
```

⚠️ `Avatar` **n'a pas de logique de repli automatique en cas d'échec de chargement de l'image** (pas de `onError` sur `<img>`) : si `src` est défini mais que l'image casse (404, réseau), le composant affiche un cercle vide plutôt que de retomber sur `fallback` — malgré ce que suggère le commentaire dans le code source. Prévoir cette gestion côté appelant si nécessaire.

⚠️ Aucune prop `alt` dédiée : l'attribut `alt` de l'`<img>` est dérivé de `fallback` (`fallback ?? ''`) — si `fallback` est absent, l'image aura un `alt` vide, ce qui nuit à l'accessibilité pour les lecteurs d'écran.
