import { Color } from "@/lib/colors"

export type Theme = {
    // ── Couche 2 : Rôles sémantiques globaux ──────────────────────────────────
    // API stable — tous les composants existants continuent d'accéder à ces
    // champs directement (theme.primary, theme.surface, etc.) sans modification.
    background:      Color
    surface:         Color
    surfaceAlt:      Color
    text:            Color
    textMuted:       Color
    primary:         Color
    primaryGradient: Color
    secondary:       Color
    success:         Color
    warning:         Color
    danger:          Color
    info:            Color
    shadow:          Color
    border:          Color
    neon: {
        purple: Color
        pink:   Color
        teal:   Color
        amber:  Color
        red:    Color
        blue:   Color
    }

    // ── Couche 3 : Overrides par composant ────────────────────────────────────
    // Chaque champ est dérivé PAR DÉFAUT de la Couche 2 — pas une nouvelle
    // couleur arbitraire. But : permettre un override ponctuel et explicite
    // plus tard, sans toucher le comportement global.
    // pages: à ajouter plus tard sur le même principe
    components: {
        button: {
            primary:         Color  // ← theme.primary
            primaryGradient: Color  // ← theme.primaryGradient
            surfaceAlt:      Color  // ← theme.surfaceAlt (secondary & icon variants)
            text:            Color  // ← theme.text
            textMuted:       Color  // ← theme.textMuted (ghost variant)
            danger:          Color  // ← theme.danger
        }
        card: {
            surface: Color  // ← theme.surface
            primary: Color  // ← theme.primary (hover tint + neon border)
            border:  Color  // ← theme.border
            shadow:  Color  // ← theme.shadow
        }
        badge: {
            primary:   Color  // ← theme.primary
            success:   Color  // ← theme.success
            warning:   Color  // ← theme.warning
            danger:    Color  // ← theme.danger
            info:      Color  // ← theme.info
            textMuted: Color  // ← theme.textMuted (default variant)
        }
        input: {
            surface:   Color  // ← theme.surface
            text:      Color  // ← theme.text
            textMuted: Color  // ← theme.textMuted (placeholder)
            border:    Color  // ← theme.border
            primary:   Color  // ← theme.primary (focus ring, caret)
            success:   Color  // ← theme.success
            danger:    Color  // ← theme.danger
        }
        select: {
            surface:    Color  // ← theme.surface
            surfaceAlt: Color  // ← theme.surfaceAlt (selected option bg)
            text:       Color  // ← theme.text
            textMuted:  Color  // ← theme.textMuted (placeholder)
            border:     Color  // ← theme.border
        }
        navbar: {
            surfaceAlt: Color  // ← theme.surfaceAlt (navbar default background)
            border:     Color  // ← theme.border
        }
        modal: {
            surface:   Color  // ← theme.surface
            text:      Color  // ← theme.text
            textMuted: Color  // ← theme.textMuted (close button)
            border:    Color  // ← theme.border
        }
        tabs: {
            border:    Color  // ← theme.border
            primary:   Color  // ← theme.primary (active underline + text)
            textMuted: Color  // ← theme.textMuted (inactive tab text)
        }
        toggle: {
            primary:   Color  // ← theme.primary (checked background)
            textMuted: Color  // ← theme.textMuted (unchecked track via withAlpha)
        }
        tooltip: {
            surfaceAlt: Color  // ← theme.surfaceAlt (tooltip background)
            text:       Color  // ← theme.text
        }
        toast: {
            surface:  Color  // ← theme.surface (toast card background)
            text:     Color  // ← theme.text
            success:  Color  // ← theme.success
            warning:  Color  // ← theme.warning
            danger:   Color  // ← theme.danger
            info:     Color  // ← theme.info
            primary:  Color  // ← theme.primary (default variant accent border)
        }
        table: {
            surface:   Color  // ← theme.surface
            border:    Color  // ← theme.border
            text:      Color  // ← theme.text
            textMuted: Color  // ← theme.textMuted (header cells)
        }
        textarea: {
            surface:   Color  // ← theme.surface (default variant background)
            border:    Color  // ← theme.border
            primary:   Color  // ← theme.primary (outlined border + focus)
            text:      Color  // ← theme.text
            textMuted: Color  // ← theme.textMuted (hint text)
            success:   Color  // ← theme.success (success border)
            danger:    Color  // ← theme.danger (error border + error text)
        }
        avatar: {
            primaryGradient: Color  // ← theme.primaryGradient (fallback background)
        }
        checkbox: {
            primary: Color  // ← theme.primary (checked bg + checked border)
            border:  Color  // ← theme.border (unchecked outline)
            text:    Color  // ← theme.text (label)
        }
        stat: {
            text:      Color  // ← theme.text (value)
            textMuted: Color  // ← theme.textMuted (icon + label)
        }
        emptyState: {
            text:      Color  // ← theme.text (title)
            textMuted: Color  // ← theme.textMuted (icon + description)
        }
        skeleton: {
            textMuted: Color  // ← theme.textMuted (shimmer base via withAlpha)
        }
        // CodeBlock garde un fond toujours sombre, independant du theme actif.
        // Les valeurs dark/light sont identiques — pas de reference aux roles globaux.
        codeBlock: {
            background: Color  // toujours #150F26
            text:       Color  // toujours #E8E2F5
            mutedText:  Color  // toujours #8A7FA8 (label de langage)
            border:     Color  // toujours #9B6DFF (separateur via withAlpha)
        }
        keyValueList: {
            text:      Color  // ← theme.text (valeurs)
            textMuted: Color  // ← theme.textMuted (cles)
        }
        blockpad: {
            paper: Color  // ← theme.surface (fond de la page recto/verso)
        }
    }
}

export type ThemeName = 'dark' | 'light'

// Couche 2 seule — utile pour typer les objets intermediaires qui construisent
// les semantiques avant d'ajouter la Couche 3. Si un champ est oublie dans
// dark2/light2, l'erreur apparait directement sur leur declaration.
export type SemanticTheme = Omit<Theme, 'components'>
