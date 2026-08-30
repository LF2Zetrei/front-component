import { hex, linearGradient } from "@/lib/colors"
import { Theme, ThemeName, SemanticTheme } from "@/types/themes"

// ── Couche 0 : Valeurs partagees entre les deux themes ────────────────────────
// Les deux seules teintes identiques dans dark ET light.
// Extraites pour qu'un seul hex('#...') existe dans tout le fichier.
const NEO_PURPLE = hex('#9B6DFF')  // neon.purple invariant de marque
const MUTED      = hex('#8A7FA8')  // textMuted identique dans les deux themes

// CodeBlock : fond toujours sombre quel que soit le theme actif (meme choix que
// NeonSigns). Ces constantes sont partagees entre dark et light.
const CODE_BG   = hex('#150F26')
const CODE_TEXT = hex('#E8E2F5')

// ── Couche 1 — Palette dark ───────────────────────────────────────────────────
// En dark, les semantiques (primary, success…) et les neons coincident :
// un seul objet palette suffit. primary / border / shadow / neon.purple
// sont tous darkP.purple — aucun hex n'est ecrit deux fois.
const darkP = {
  purple:     NEO_PURPLE,
  pink:       hex('#FF6EC7'),
  teal:       hex('#4DD9AC'),
  amber:      hex('#FFB347'),
  red:        hex('#FF4D5A'),
  blue:       hex('#5AC8FF'),
  bg:         hex('#0D0A1A'),
  surface:    hex('#1A1232'),
  surfaceAlt: hex('#130E28'),
  text:       hex('#F0EBFF'),
  muted:      MUTED,
}

const darkGrad = linearGradient(120, [darkP.purple.value, darkP.pink.value])

// ── Couche 1 — Palette light ──────────────────────────────────────────────────
// En light, les semantiques sont plus sombres (contraste sur fond clair).
// neon.purple reutilise NEO_PURPLE (invariant de marque partage avec darkP).
const lightP = {
  // Neons
  purple:     NEO_PURPLE,        // partage avec darkP — un seul hex dans le fichier
  pink:       hex('#F472B6'),
  teal:       hex('#2DD4BF'),
  amber:      hex('#FB923C'),
  red:        hex('#F87171'),
  blue:       hex('#60A5FA'),
  // Semantique UI
  primary:    hex('#7C3AED'),
  secondary:  hex('#DB2777'),
  success:    hex('#0F766E'),
  warning:    hex('#A16207'),
  danger:     hex('#C2186B'),
  info:       hex('#1D63C4'),
  border:     hex('#E9DDF9'),
  // Neutrals
  bg:         hex('#FDF9FF'),
  surface:    hex('#FFFFFF'),
  surfaceAlt: hex('#F6EFFC'),
  text:       hex('#2A2438'),
  muted:      MUTED,             // partage avec darkP — un seul hex dans le fichier
}

const lightGrad = linearGradient(120, [lightP.primary.value, lightP.secondary.value])

// ── Couche 2 — Roles semantiques dark ────────────────────────────────────────
// Objet intermediaire : on le definit avant l'objet Theme complet pour que
// la Couche 3 puisse referencer ses champs (dark2.primary, dark2.border…)
// sans reference circulaire. Chaque champ de Couche 3 pointe vers un champ
// de dark2, pas directement vers la palette.
const dark2: SemanticTheme = {
  background:      darkP.bg,
  surface:         darkP.surface,
  surfaceAlt:      darkP.surfaceAlt,
  text:            darkP.text,
  textMuted:       darkP.muted,
  primary:         darkP.purple,
  primaryGradient: darkGrad,
  secondary:       darkP.pink,
  success:         darkP.teal,
  warning:         darkP.amber,
  danger:          darkP.red,
  info:            darkP.blue,
  border:          darkP.purple,  // dark : bordure = accent primary
  shadow:          darkP.purple,  // dark : ombre   = accent primary
  neon: {
    purple: darkP.purple,
    pink:   darkP.pink,
    teal:   darkP.teal,
    amber:  darkP.amber,
    red:    darkP.red,
    blue:   darkP.blue,
  },
}

// ── Couche 2 + 3 — Theme dark ─────────────────────────────────────────────────
export const dark: Theme = {
  ...dark2,

  // Couche 3 : chaque champ reference un champ de dark2 (Couche 2),
  // jamais la palette directement ni un hex literal.
  components: {
    button: {
      primary:         dark2.primary,
      primaryGradient: dark2.primaryGradient,
      surfaceAlt:      dark2.surfaceAlt,
      text:            dark2.text,
      textMuted:       dark2.textMuted,
      danger:          dark2.danger,
    },
    card: {
      surface: dark2.surface,
      primary: dark2.primary,
      border:  dark2.border,
      shadow:  dark2.shadow,
    },
    badge: {
      primary:   dark2.primary,
      success:   dark2.success,
      warning:   dark2.warning,
      danger:    dark2.danger,
      info:      dark2.info,
      textMuted: dark2.textMuted,
    },
    input: {
      surface:   dark2.surface,
      text:      dark2.text,
      textMuted: dark2.textMuted,
      border:    dark2.border,
      primary:   dark2.primary,
      success:   dark2.success,
      danger:    dark2.danger,
    },
    select: {
      surface:    dark2.surface,
      surfaceAlt: dark2.surfaceAlt,
      text:       dark2.text,
      textMuted:  dark2.textMuted,
      border:     dark2.border,
    },
    navbar: {
      surfaceAlt: dark2.surfaceAlt,
      border:     dark2.border,
    },
    modal: {
      surface:   dark2.surface,
      text:      dark2.text,
      textMuted: dark2.textMuted,
      border:    dark2.border,
    },
    tabs: {
      border:    dark2.border,
      primary:   dark2.primary,
      textMuted: dark2.textMuted,
    },
    toggle: {
      primary:   dark2.primary,
      textMuted: dark2.textMuted,
    },
    tooltip: {
      surfaceAlt: dark2.surfaceAlt,
      text:       dark2.text,
    },
    toast: {
      surface:  dark2.surface,
      text:     dark2.text,
      success:  dark2.success,
      warning:  dark2.warning,
      danger:   dark2.danger,
      info:     dark2.info,
      primary:  dark2.primary,
    },
    table: {
      surface:   dark2.surface,
      border:    dark2.border,
      text:      dark2.text,
      textMuted: dark2.textMuted,
    },
    textarea: {
      surface:   dark2.surface,
      border:    dark2.border,
      primary:   dark2.primary,
      text:      dark2.text,
      textMuted: dark2.textMuted,
      success:   dark2.success,
      danger:    dark2.danger,
    },
    avatar: {
      primaryGradient: dark2.primaryGradient,
    },
    checkbox: {
      primary: dark2.primary,
      border:  dark2.border,
      text:    dark2.text,
    },
    stat: {
      text:      dark2.text,
      textMuted: dark2.textMuted,
    },
    emptyState: {
      text:      dark2.text,
      textMuted: dark2.textMuted,
    },
    skeleton: {
      textMuted: dark2.textMuted,
    },
    // CodeBlock : fond toujours sombre — memes valeurs dans dark et light.
    codeBlock: {
      background: CODE_BG,
      text:       CODE_TEXT,
      mutedText:  MUTED,
      border:     NEO_PURPLE,
    },
    keyValueList: {
      text:      dark2.text,
      textMuted: dark2.textMuted,
    },
    blockpad: {
      paper: dark2.surface,
    },
  },
}

// ── Couche 2 — Roles semantiques light ───────────────────────────────────────
const light2: SemanticTheme = {
  background:      lightP.bg,
  surface:         lightP.surface,
  surfaceAlt:      lightP.surfaceAlt,
  text:            lightP.text,
  textMuted:       lightP.muted,
  primary:         lightP.primary,
  primaryGradient: lightGrad,
  secondary:       lightP.secondary,
  success:         lightP.success,
  warning:         lightP.warning,
  danger:          lightP.danger,
  info:            lightP.info,
  border:          lightP.border,
  shadow:          lightP.primary,  // light : ombre = primary (#7C3AED)
  neon: {
    purple: lightP.purple,
    pink:   lightP.pink,
    teal:   lightP.teal,
    amber:  lightP.amber,
    red:    lightP.red,
    blue:   lightP.blue,
  },
}

// ── Couche 2 + 3 — Theme light ────────────────────────────────────────────────
export const light: Theme = {
  ...light2,

  // Couche 3 : meme principe que dark — reference light2.xxx, jamais la palette.
  components: {
    button: {
      primary:         light2.primary,
      primaryGradient: light2.primaryGradient,
      surfaceAlt:      light2.surfaceAlt,
      text:            light2.text,
      textMuted:       light2.textMuted,
      danger:          light2.danger,
    },
    card: {
      surface: light2.surface,
      primary: light2.primary,
      border:  light2.border,
      shadow:  light2.shadow,
    },
    badge: {
      primary:   light2.primary,
      success:   light2.success,
      warning:   light2.warning,
      danger:    light2.danger,
      info:      light2.info,
      textMuted: light2.textMuted,
    },
    input: {
      surface:   light2.surface,
      text:      light2.text,
      textMuted: light2.textMuted,
      border:    light2.border,
      primary:   light2.primary,
      success:   light2.success,
      danger:    light2.danger,
    },
    select: {
      surface:    light2.surface,
      surfaceAlt: light2.surfaceAlt,
      text:       light2.text,
      textMuted:  light2.textMuted,
      border:     light2.border,
    },
    navbar: {
      surfaceAlt: light2.surfaceAlt,
      border:     light2.border,
    },
    modal: {
      surface:   light2.surface,
      text:      light2.text,
      textMuted: light2.textMuted,
      border:    light2.border,
    },
    tabs: {
      border:    light2.border,
      primary:   light2.primary,
      textMuted: light2.textMuted,
    },
    toggle: {
      primary:   light2.primary,
      textMuted: light2.textMuted,
    },
    tooltip: {
      surfaceAlt: light2.surfaceAlt,
      text:       light2.text,
    },
    toast: {
      surface:  light2.surface,
      text:     light2.text,
      success:  light2.success,
      warning:  light2.warning,
      danger:   light2.danger,
      info:     light2.info,
      primary:  light2.primary,
    },
    table: {
      surface:   light2.surface,
      border:    light2.border,
      text:      light2.text,
      textMuted: light2.textMuted,
    },
    textarea: {
      surface:   light2.surface,
      border:    light2.border,
      primary:   light2.primary,
      text:      light2.text,
      textMuted: light2.textMuted,
      success:   light2.success,
      danger:    light2.danger,
    },
    avatar: {
      primaryGradient: light2.primaryGradient,
    },
    checkbox: {
      primary: light2.primary,
      border:  light2.border,
      text:    light2.text,
    },
    stat: {
      text:      light2.text,
      textMuted: light2.textMuted,
    },
    emptyState: {
      text:      light2.text,
      textMuted: light2.textMuted,
    },
    skeleton: {
      textMuted: light2.textMuted,
    },
    // CodeBlock : fond toujours sombre — memes valeurs dans dark et light.
    codeBlock: {
      background: CODE_BG,
      text:       CODE_TEXT,
      mutedText:  MUTED,
      border:     NEO_PURPLE,
    },
    keyValueList: {
      text:      light2.text,
      textMuted: light2.textMuted,
    },
    blockpad: {
      paper: light2.surface,
    },
  },
}

export const themes: Record<ThemeName, Theme> = {
  dark,
  light,
}
