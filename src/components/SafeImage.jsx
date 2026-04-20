import { useMemo, useState } from 'react'

const FALLBACK_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#0a0a0a"/>
      <stop offset="1" stop-color="#18181b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g)"/>
  <rect x="60" y="60" width="680" height="480" rx="28" fill="#0f172a" opacity="0.35" stroke="#27272a"/>
  <path d="M190 420l110-140 110 130 90-110 120 120H190z" fill="#3f3f46" opacity="0.75"/>
  <circle cx="320" cy="240" r="44" fill="#52525b" opacity="0.9"/>
  <text x="400" y="515" text-anchor="middle" fill="#a1a1aa" font-family="ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto" font-size="18">
    Image unavailable
  </text>
</svg>
`)

export default function SafeImage({
  src,
  alt = '',
  className,
  loading = 'lazy',
  referrerPolicy = 'no-referrer',
  fallbackSrc,
  ...rest
}) {
  const resolvedFallback = useMemo(() => fallbackSrc || FALLBACK_SVG, [fallbackSrc])
  const [currentSrc, setCurrentSrc] = useState(src || resolvedFallback)

  // Keep in sync when parent updates src (e.g. filters, route change)
  if (currentSrc !== (src || resolvedFallback) && currentSrc !== resolvedFallback) {
    // eslint-disable-next-line react/no-render-return-value
    setCurrentSrc(src || resolvedFallback)
  }

  return (
    <img
      src={currentSrc || resolvedFallback}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy={referrerPolicy}
      onError={() => setCurrentSrc(resolvedFallback)}
      {...rest}
    />
  )
}

