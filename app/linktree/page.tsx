// app/duchesscats/page.tsx
/*"use client"
import { CSSProperties } from "react"
import { Baloo_2 } from "next/font/google"
import { StarrySky } from "@/components/linktree/StarrySky"
import { ClanBadge } from "@/components/linktree/Clanbadge"
import { Button } from "@/components/buttons/Button"
import { Avatar } from "@/components/Images/Avatar"
import { Card } from "@/components/cards/Card"
import styles from "./duchesscats.module.css"

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-duchesscats',
})

const LINKS = [
  { label: 'Watch live on Twitch', icon: 'Twitch' as const, href: 'https://twitch.tv/duchesscats' },
  { label: 'Join the Discord', icon: 'MessageCircle' as const, href: 'https://discord.gg/8e2UuZPVcS' },
  { label: 'TikTok', icon: 'Music2' as const, href: 'https://www.tiktok.com/@hejovee' },
  { label: 'YouTube vods', icon: 'Youtube' as const, href: 'https://www.youtube.com/@DuchessCats_vods' },
  { label: 'Ko-fi', icon: 'Coffee' as const, href: 'https://ko-fi.com/duchesscats' },
  { label: 'Throne wishlist', icon: 'Gift' as const, href: 'https://throne.com/duchesscats' },
  { label: 'Instagram', icon: 'Instagram' as const, href: 'https://throne.com/duchesscats'},
]

export default function DuchessCatsLinktree() {
  return (
    <div className={`${styles.page} ${baloo.variable}`}>
      <Card
        variant="ghost"
        padding={0}
        className={styles.card}
        style={{ position: 'relative' } as CSSProperties}
      >
        <StarrySky count={55} />

        <div className={styles.content}>
          <div className={styles.identityGroup}>
            <div className={styles.avatarRing}>
              <Avatar size="xl" fallback="DC" src="/duchesscats/avatar.png" style={{ width: '100%', height: '100%', background: '#3A2356' }} />
            </div>

            <p className={styles.name}>DuchessCats</p>
            <p className={styles.subtitle}>welcome to my cozy corner ✨</p>
          </div>

          <div className={styles.linkGroup}>
            <div className={styles.linkList}>
              {LINKS.map((link) => (
                <Button
                  key={link.label}
                  href={link.href}
                  variant="glass"
                  size="xl"
                  className={styles.linkButton}
                  style={{ width: '100%', justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <span style={{ flex: 1, textAlign: 'left' }}>{link.label}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#FFB3DE" style={{ flexShrink: 0 }} aria-hidden="true">
                    <path d="M12 21s-7.5-4.6-10.2-9.3C.3 8.8 1.6 5 5.2 4.1c2-.5 4 .3 5.3 2 1.3-1.7 3.3-2.5 5.3-2 3.6.9 4.9 4.7 3.4 7.6C19.5 16.4 12 21 12 21z" />
                  </svg>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className={styles.clanBadgeWrap}>
        <ClanBadge fallback="?" src="/duchesscats/grim_clan.png" />
      </div>
    </div>
  )
}*/

// app/duchesscats/page.tsx
"use client"
import { CSSProperties, useState } from "react"
import { Baloo_2, Creepster } from "next/font/google"
import { StarrySky } from "@/components/linktree/StarrySky"
import { ClanBadge } from "@/components/linktree/Clanbadge"
import { GrimClanButton, GrimMemberCard, GRIM_MEMBERS } from "@/components/linktree/GrimClan"
import { Button } from "@/components/buttons/Button"
import { Avatar } from "@/components/Images/Avatar"
import { Card } from "@/components/cards/Card"
import styles from "./duchesscats.module.css"

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-duchesscats',
})

// Creepster — chargée mais appliquée uniquement en mode Grim.
// Exposée via variable CSS --font-grim plutôt qu'une className,
// pour pouvoir la swapper dynamiquement sans démonter/remonter
// des éléments dont la police dépend.
const creepster = Creepster({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-grim',
})

const LINKS = [
  { label: 'Watch live on Twitch', icon: 'Twitch' as const, href: 'https://twitch.tv/duchesscats' },
  { label: 'Join the Discord',     icon: 'MessageCircle' as const, href: 'https://discord.gg/8e2UuZPVcS' },
  { label: 'TikTok',               icon: 'Music2' as const, href: 'https://www.tiktok.com/@hejovee' },
  { label: 'YouTube vods',         icon: 'Youtube' as const, href: 'https://www.youtube.com/@DuchessCats_vods' },
  { label: 'Ko-fi',                icon: 'Coffee' as const, href: 'https://ko-fi.com/duchesscats' },
  { label: 'Throne wishlist',      icon: 'Gift' as const, href: 'https://throne.com/duchesscats' },
  { label: 'Instagram',            icon: 'Instagram' as const, href: 'https://throne.com/duchesscats' },
  { label: 'Grim family', icon:'' as const, href: "https://www.twitch.tv/team/grimfamily" },
]

export default function DuchessCatsLinktree() {
  const [grimMode, setGrimMode] = useState(false)

  return (
    // Les deux variables de police sont toujours montées sur .page —
    // la bascule grimMode ne change que font-family dans .card/.content
    // via les classes CSS, pas le chargement de la police lui-même.
    <div
      className={`${styles.page} ${baloo.variable} ${creepster.variable}`}
      data-grim={grimMode ? 'true' : undefined}
    >
      {/* Membres du clan — en dehors de Card, positionnés dans le fond
          entre le bord de l'écran et la carte, visibles uniquement
          en mode Grim. Ils sont dans le DOM même en mode normal
          (opacity 0, pointer-events none) pour que la transition
          d'entrée soit fluide sans montage/démontage. */}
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
        <StarrySky count={grimMode ? 20 : 55} />

        <div className={`${styles.content} ${grimMode ? styles.contentGrim : ''}`}>
          <div className={styles.identityGroup}>
            <div className={styles.avatarRing}>
              <Avatar
                size="xl"
                fallback="DC"
                src="/duchesscats/avatar.png"
                style={{ width: '100%', height: '100%', background: '#3A2356' }}
              />
            </div>
            <p className={`${styles.name} ${grimMode ? styles.nameGrim : ''}`}>
              DuchessCats
            </p>
            <p className={`${styles.subtitle} ${grimMode ? styles.subtitleGrim : ''}`}>
              {grimMode ? 'Streamers I recommand' : 'welcome to my cozy corner ✨'}
            </p>
          </div>

          <div className={styles.linkGroup}>
            <div className={styles.linkList}>
              {LINKS.map((link) => (
                <Button
                  key={link.label}
                  href={link.href}
                  variant="glass"
                  size="xl"
                  className={`${styles.linkButton} ${grimMode ? styles.linkButtonGrim : ''}`}
                  style={{ width: '100%', justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <span style={{ flex: 1, textAlign: 'left' }}>{link.label}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill={grimMode ? '#CC3333' : '#FFB3DE'} style={{ flexShrink: 0 }} aria-hidden="true">
                    <path d="M12 21s-7.5-4.6-10.2-9.3C.3 8.8 1.6 5 5.2 4.1c2-.5 4 .3 5.3 2 1.3-1.7 3.3-2.5 5.3-2 3.6.9 4.9 4.7 3.4 7.6C19.5 16.4 12 21 12 21z" />
                  </svg>
                </Button>
              ))}

              {/* Bouton Grim Clan — toujours visible, déclenche la
                  transformation de la page */}
              <GrimClanButton
                grimMode={grimMode}
                onToggle={() => setGrimMode(g => !g)}
                style={{ marginTop: 8 }}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}