export function SStoMSS(seconds: number): string {
  const hours   = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs    = Math.floor(seconds % 60)

  const mm = minutes < 10 ? `0${minutes}` : `${minutes}`
  const ss = secs    < 10 ? `0${secs}`    : `${secs}`

  if (hours > 0) {
    return `${hours}:${mm}:${ss}` 
  }
  return `${minutes}:${ss}`
}