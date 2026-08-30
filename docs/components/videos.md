# Lecteur vidéo

Cette famille de composants (`components/videos/`) forme un lecteur vidéo modulaire construit autour d'un unique **Context React** : `VideoContext` (fichier `context/VideoContext.tsx`).

L'architecture repose sur trois couches :

1. **`VideoProvider`** — fournit et centralise tout l'état de lecture (lecture/pause, temps, volume, plein écran, vitesse, playlist, qualité...) ainsi que les actions qui le manipulent. Il possède la seule référence (`videoRef`) vers l'élément `<video>` du DOM.
2. **`VideoPlayer`** — composant racine. Il instancie automatiquement un `VideoProvider` autour d'une playlist, rend la balise `<video>` réelle et affiche les `children` (les contrôles) par-dessus, en position absolue.
3. **Les contrôles granulaires** (`VideoPlayPause`, `VideoMute`, `VideoNext`, `VideoPrev`, `VideoProgressBar`, `VideoQuality`, `VideoSpeed`, `VideoTime`, `VideoVolume`, `VideoFullscreen`) — chacun consomme le contexte via le hook `useVideo()` et n'a pas besoin de connaître l'état des autres. Ils doivent tous être rendus **à l'intérieur** de `VideoPlayer` (ou d'un `VideoProvider` manuel), sans quoi `useVideo()` lève une erreur.

Cette séparation permet de composer librement une barre de contrôle (boutons visibles/masqués, ordre, tailles, variantes) sans jamais toucher à la logique de lecture elle-même.

## VideoContext / VideoProvider

Le hook `useVideo()` (exporté par `context/VideoContext.tsx`) donne accès à la valeur suivante. Il lève `Error('useVideo must be used inside <VideoProvider>')` si utilisé hors d'un `VideoProvider`.

`VideoProvider` prend en props `children: ReactNode` et `playlist: VideoItem[]`. Il est instancié automatiquement par `VideoPlayer` — il n'est généralement pas nécessaire de le poser à la main.

### Types

```ts
type VideoSource = { src: string; quality: string }
type VideoItem = { src: string | VideoSource[]; poster?: string; label?: string }
```

Un `VideoItem.src` est soit une simple URL (source unique, pas de sélecteur de qualité), soit un tableau de `VideoSource` (plusieurs qualités disponibles, ex. 480p/720p/1080p).

### État exposé

| Propriété | Type | Description |
|---|---|---|
| `isPlaying` | `boolean` | Vrai si la vidéo est en cours de lecture |
| `currentTime` | `number` | Temps de lecture actuel (secondes) |
| `duration` | `number` | Durée totale de la vidéo courante (secondes) |
| `volume` | `number` | Volume, entre `0` et `1` |
| `isMuted` | `boolean` | Vrai si la vidéo est coupée |
| `isFullscreen` | `boolean` | Vrai si le lecteur est en plein écran |
| `playbackRate` | `number` | Vitesse de lecture actuelle (ex. `1`, `1.5`) |
| `currentIndex` | `number` | Index de la vidéo courante dans la playlist |
| `playlist` | `VideoItem[]` | Playlist complète fournie au `VideoProvider` |
| `currentQuality` | `string \| null` | Qualité sélectionnée, `null` si source unique (pas de notion de qualité) |
| `availableQualities` | `string[]` | Qualités disponibles pour la vidéo courante (vide si source unique) |
| `videoRef` | `RefObject<HTMLVideoElement \| null>` | Référence vers l'élément `<video>` réel du DOM |

### Actions exposées

| Action | Signature | Description |
|---|---|---|
| `play` | `() => void` | Démarre la lecture |
| `pause` | `() => void` | Met en pause |
| `togglePlay` | `() => void` | Bascule lecture/pause |
| `seek` | `(time: number) => void` | Déplace la lecture à un temps donné (secondes) |
| `setVolume` | `(v: number) => void` | Définit le volume (0 à 1) |
| `toggleMute` | `() => void` | Bascule le mode muet |
| `toggleFullscreen` | `() => void` | Bascule le plein écran (`requestFullscreen` / `exitFullscreen`) |
| `setPlaybackRate` | `(rate: number) => void` | Définit la vitesse de lecture |
| `next` | `() => void` | Passe à la vidéo suivante de la playlist (borné au dernier index) |
| `prev` | `() => void` | Revient à la vidéo précédente (borné à l'index 0) |
| `setCurrentTime` | `(t: number) => void` | Met à jour `currentTime` (utilisé en interne par `VideoPlayer` sur `onTimeUpdate`) |
| `setDuration` | `(d: number) => void` | Met à jour `duration` (utilisé en interne par `VideoPlayer` sur `onDurationChange`) |
| `setQuality` | `(quality: string) => void` | Change la qualité active ; conserve la position de lecture et l'état lecture/pause lors du changement de source |

⚠️ Tous les composants de contrôle listés ci-dessous appellent `useVideo()` et doivent donc être rendus à l'intérieur d'un `<VideoPlayer>` (ou d'un `<VideoProvider>` posé manuellement).

## VideoPlayer

Composant racine du lecteur. Il normalise la `playlist` (accepte un `VideoItem` unique ou un tableau), instancie le `VideoProvider` correspondant, rend l'élément `<video>` du DOM et affiche les contrôles passés en `children` par-dessus, en position absolue (le conteneur racine est en `position: relative`).

La source effective de la vidéo est recalculée à partir de `currentQuality` via `resolveSource()` : si la vidéo courante n'a qu'une source unique, la qualité est ignorée.

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `playlist` | `VideoItem \| VideoItem[]` | Oui | — | Vidéo(s) à lire. Une valeur unique est convertie en playlist d'un seul élément |
| `autoPlay` | `boolean` | Non | `undefined` | Lecture automatique au chargement |
| `loop` | `boolean` | Non | `undefined` | Relance la vidéo en boucle |
| `muted` | `boolean` | Non | `undefined` | Démarre la vidéo sans son |
| `volume` | `number` | Non | `undefined` | Volume initial/contrôlé (0 à 1), synchronisé avec l'élément `<video>` via `setVolume` |
| `showControls` | `boolean` | Non | `true` | Affiche ou masque les `children` (contrôles custom) sans les démonter. Sans effet si aucun `children` n'est fourni |
| `nativeControls` | `boolean` | Non | `undefined` | Utilise les contrôles natifs du navigateur (`<video controls>`) — à utiliser sans `children` |
| `width` | `number \| string` | Non | `undefined` | Largeur du conteneur |
| `height` | `number \| string` | Non | `undefined` | Hauteur du conteneur |
| `children` | `ReactNode` | Non | `undefined` | Contrôles custom superposés à la vidéo (boutons, barre de progression, etc.) |
| `className` | `string` | Non | `undefined` | Classe CSS appliquée au conteneur racine |
| `style` | `CSSProperties` | Non | `undefined` | Styles inline additionnels du conteneur racine |

### Exemple

```tsx
import { VideoPlayer } from "@/components/videos/VideoPlayer"
import { VideoPlayPause } from "@/components/videos/VideoPlayPause"
import { VideoProgressBar } from "@/components/videos/VideoProgressBar"

<VideoPlayer
  playlist={{ src: "https://example.com/video.mp4", label: "Ma vidéo" }}
  width="100%"
  height={400}
>
  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12 }}>
    <VideoPlayPause size="sm" />
    <VideoProgressBar />
  </div>
</VideoPlayer>
```

Lecteur en autoplay muet, sans contrôles custom (bannière hero) :

```tsx
<VideoPlayer
  playlist={{ src: "https://example.com/hero.mp4" }}
  autoPlay
  muted
  loop
  width="100%"
  height={200}
/>
```

## VideoPlayPause

Bouton qui bascule lecture/pause de la vidéo courante. Affiche l'icône `Pause` quand la vidéo est en lecture, `Play` sinon.

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `variant` | `ButtonVariant` (`'primary' \| 'secondary' \| 'ghost' \| 'outline' \| 'danger' \| 'icon' \| 'glass'`) | Non | `'primary'` | Variante visuelle du bouton |
| `size` | `ButtonSize` (`'sm' \| 'md' \| 'lg' \| 'xl'`) | Non | `'md'` | Taille du bouton |
| `className` | `string` | Non | `undefined` | Classe CSS additionnelle |

### Exemple

```tsx
import { VideoPlayer } from "@/components/videos/VideoPlayer"
import { VideoPlayPause } from "@/components/videos/VideoPlayPause"

<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }}>
  <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
    <VideoPlayPause variant="primary" size="md" />
  </div>
</VideoPlayer>
```

## VideoMute

Bouton qui bascule le mode muet de la vidéo courante. Affiche l'icône `VolumeOff` quand la vidéo est coupée, `Volume2` sinon.

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `variant` | `ButtonVariant` | Non | `'primary'` | Variante visuelle du bouton |
| `size` | `ButtonSize` | Non | `'md'` | Taille du bouton |
| `className` | `string` | Non | `undefined` | Classe CSS additionnelle |

### Exemple

```tsx
<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }} muted>
  <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
    <VideoMute variant="ghost" size="sm" />
  </div>
</VideoPlayer>
```

## VideoNext

Bouton qui passe à la vidéo suivante de la playlist. Désactivé automatiquement (`disabled`) lorsque la vidéo courante est la dernière de la playlist.

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `variant` | `ButtonVariant` | Non | `'ghost'` | Variante visuelle du bouton |
| `size` | `ButtonSize` | Non | `'md'` | Taille du bouton |
| `className` | `string` | Non | `undefined` | Classe CSS additionnelle |

### Exemple

```tsx
import { VideoNext } from "@/components/videos/VideoNext"
import { VideoPrev } from "@/components/videos/VideoPrev"

<VideoPlayer playlist={[video1, video2, video3]}>
  <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8 }}>
    <VideoPrev size="sm" />
    <VideoNext size="sm" />
  </div>
</VideoPlayer>
```

## VideoPrev

Bouton qui revient à la vidéo précédente de la playlist. Désactivé automatiquement (`disabled`) lorsque la vidéo courante est la première (index 0).

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `variant` | `ButtonVariant` | Non | `'ghost'` | Variante visuelle du bouton |
| `size` | `ButtonSize` | Non | `'md'` | Taille du bouton |
| `className` | `string` | Non | `undefined` | Classe CSS additionnelle |

### Exemple

```tsx
<VideoPlayer playlist={[video1, video2, video3]}>
  <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 8 }}>
    <VideoPrev size="sm" />
    <VideoPlayPause size="sm" />
    <VideoNext size="sm" />
  </div>
</VideoPlayer>
```

## VideoProgressBar

Barre de progression cliquable. Affiche visuellement le ratio `currentTime / duration` et permet de déplacer la lecture en cliquant à un endroit de la barre (`seek`). Le style suit le thème courant (`useTheme()`) pour les couleurs de fond et de progression.

Ce composant ne prend aucune prop.

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| — | — | — | — | Aucune prop : le composant ne prend aucun paramètre |

### Exemple

```tsx
import { VideoProgressBar } from "@/components/videos/VideoProgressBar"

<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }}>
  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12 }}>
    <VideoProgressBar />
  </div>
</VideoPlayer>
```

## VideoQuality

Sélecteur de qualité vidéo sous forme de menu déroulant (bouton affichant la qualité courante, liste déroulante au clic). Se ferme automatiquement au clic en dehors du composant.

Ne s'affiche (retourne `null`) que si la vidéo courante possède plusieurs sources (`availableQualities.length === 0` sinon), c'est-à-dire lorsque `VideoItem.src` est un tableau de `VideoSource`. Pour une source unique (`src: string`), le composant est invisible.

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `className` | `string` | Non | `undefined` | Classe CSS appliquée au conteneur du sélecteur |

### Exemple

```tsx
import { VideoQuality } from "@/components/videos/VideoQuality"
import type { VideoItem, VideoSource } from "@/context/VideoContext"

const sources: VideoSource[] = [
  { quality: "480p",  src: "https://example.com/video-480p.mp4" },
  { quality: "720p",  src: "https://example.com/video-720p.mp4" },
  { quality: "1080p", src: "https://example.com/video-1080p.mp4" },
]

const playlist: VideoItem[] = [{ src: sources, label: "Démo multi-qualité" }]

<VideoPlayer playlist={playlist}>
  <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
    <VideoQuality />
  </div>
</VideoPlayer>
```

## VideoSpeed

Sélecteur de vitesse de lecture sous forme de menu déroulant (bouton affichant la vitesse courante suivie de `x`, liste déroulante au clic). Se ferme automatiquement au clic en dehors du composant.

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `speeds` | `number[]` | Non | `[0.5, 0.75, 1, 1.25, 1.5, 2]` | Liste des vitesses proposées dans le menu |
| `className` | `string` | Non | `undefined` | Classe CSS appliquée au conteneur du sélecteur |

### Exemple

```tsx
import { VideoSpeed } from "@/components/videos/VideoSpeed"

<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }}>
  <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
    <VideoSpeed speeds={[0.25, 0.5, 1, 2, 4]} />
  </div>
</VideoPlayer>
```

## VideoTime

Affiche le temps de lecture courant et la durée totale au format `mm:ss / mm:ss` (via l'utilitaire `SStoMSS` de `lib/time`).

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `className` | `string` | Oui | — | Classe CSS appliquée au `<span>` (aucune valeur par défaut ; passer `className=""` si non utilisé) |

### Exemple

```tsx
import { VideoTime } from "@/components/videos/VideoTime"

<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }}>
  <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
    <VideoTime className="" />
  </div>
</VideoPlayer>
```

## VideoVolume

Curseur (`<input type="range">`) permettant de régler le volume entre 0 et 1, pas de `0.01`. La couleur d'accentuation suit le thème courant (`useTheme()`).

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `width` | `number \| string` | Non | `100` | Largeur du curseur |

### Exemple

```tsx
import { VideoVolume } from "@/components/videos/VideoVolume"

<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }}>
  <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
    <VideoVolume width={120} />
  </div>
</VideoPlayer>
```

## VideoFullscreen

Bouton qui bascule le mode plein écran du lecteur (`requestFullscreen` / `exitFullscreen`). Affiche l'icône `Minimize` en plein écran, `Maximize` sinon.

Note : le fichier source est `VideoFullScreen.tsx` mais le composant exporté s'appelle `VideoFullscreen` (import : `import { VideoFullscreen } from "@/components/videos/VideoFullScreen"`).

⚠️ Doit être utilisé à l'intérieur de `<VideoPlayer>` (consomme `useVideo()`).

### Props

| Prop | Type | Requis | Défaut | Description |
|---|---|---|---|---|
| `variant` | `ButtonVariant` | Non | `'ghost'` | Variante visuelle du bouton |
| `size` | `ButtonSize` | Non | `'md'` | Taille du bouton |
| `className` | `string` | Non | `undefined` | Classe CSS additionnelle |

### Exemple

```tsx
import { VideoFullscreen } from "@/components/videos/VideoFullScreen"

<VideoPlayer playlist={{ src: "https://example.com/video.mp4" }}>
  <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
    <VideoFullscreen size="sm" variant="outline" />
  </div>
</VideoPlayer>
```

## Exemple complet

Lecteur vidéo assemblé de bout en bout, avec playlist, tous les contrôles et une barre superposée en bas de la vidéo — inspiré de `app/videos/page.tsx`.

```tsx
import { VideoPlayer } from "@/components/videos/VideoPlayer"
import { VideoPlayPause } from "@/components/videos/VideoPlayPause"
import { VideoMute } from "@/components/videos/VideoMute"
import { VideoVolume } from "@/components/videos/VideoVolume"
import { VideoProgressBar } from "@/components/videos/VideoProgressBar"
import { VideoTime } from "@/components/videos/VideoTime"
import { VideoSpeed } from "@/components/videos/VideoSpeed"
import { VideoNext } from "@/components/videos/VideoNext"
import { VideoPrev } from "@/components/videos/VideoPrev"
import { VideoFullscreen } from "@/components/videos/VideoFullScreen"
import { VideoQuality } from "@/components/videos/VideoQuality"
import type { VideoItem } from "@/context/VideoContext"

const PLAYLIST: VideoItem[] = [
  { src: "https://example.com/flower.mp4", label: "Flower" },
  { src: "https://example.com/friday.mp4", label: "Friday" },
  { src: "https://example.com/movie.mp4", label: "Movie" },
]

const controlsBar: React.CSSProperties = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 12px',
  background: 'linear-gradient(transparent, rgba(0,0,0,.75))',
}

export function FullVideoPlayer() {
  return (
    <VideoPlayer playlist={PLAYLIST} width="100%" height={480}>
      <div style={controlsBar}>
        <VideoPrev size="sm" />
        <VideoPlayPause size="sm" />
        <VideoNext size="sm" />
        <VideoMute size="sm" />
        <VideoVolume width={80} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <VideoProgressBar />
          <VideoTime className="" />
        </div>
        <VideoQuality />
        <VideoSpeed />
        <VideoFullscreen size="sm" />
      </div>
    </VideoPlayer>
  )
}
```

Ici, `VideoPlayer` instancie lui-même le `VideoProvider` autour de la playlist : tous les contrôles placés dans ses `children` partagent automatiquement le même état via `useVideo()`, sans configuration supplémentaire.
