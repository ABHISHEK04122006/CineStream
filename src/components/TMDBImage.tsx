import { useState, useMemo } from 'react'
import { useConfig } from '@/context/ConfigContext'

export type TMDBImageFormat = 'poster' | 'backdrop'

interface TMDBImageProps {
  path: string | null
  format?: TMDBImageFormat
  alt: string
  className?: string
  sizes?: string
  /** Optional: force a specific size token (e.g. 'w500') instead of srcset */
  size?: string
}

/** Build full image URL from config. Never use hardcoded base URL. */
function buildImageUrl(
  baseUrl: string,
  size: string,
  path: string
): string {
  if (!path.startsWith('/')) path = '/' + path
  return `${baseUrl}${size}${path}`
}

export function TMDBImage({
  path,
  format = 'poster',
  alt,
  className = '',
  sizes,
  size: forcedSize,
}: TMDBImageProps) {
  const { config } = useConfig()
  const [loaded, setLoaded] = useState(false)

  const { src, srcSet, defaultSizes } = useMemo(() => {
    if (!config || !path) {
      return { src: '', srcSet: '', defaultSizes: '' }
    }
    const base = config.images.secure_base_url
    const sizeList =
      format === 'backdrop'
        ? config.images.backdrop_sizes
        : config.images.poster_sizes

    if (forcedSize) {
      const src = buildImageUrl(base, forcedSize, path)
      return { src, srcSet: '', defaultSizes: '' }
    }

    const usable = sizeList.filter((s) => s.startsWith('w') || s === 'original')
    if (usable.length === 0) {
      const fallback = 'w500'
      const src = buildImageUrl(base, fallback, path)
      return { src, srcSet: '', defaultSizes: '' }
    }

    const set = usable
      .map((s) => {
        const w = s === 'original' ? '1920' : s.slice(1)
        return `${buildImageUrl(base, s, path)} ${w}w`
      })
      .join(', ')
    const defaultSrc = buildImageUrl(base, usable[usable.length - 1] || 'w500', path)
    const defaultSizes =
      sizes ||
      (format === 'backdrop'
        ? '(max-width: 780px) 100vw, 780px'
        : '(max-width: 400px) 50vw, (max-width: 800px) 33vw, 200px')

    return { src: defaultSrc, srcSet: set, defaultSizes }
  }, [config, path, format, forcedSize, sizes])

  if (!config || !path) {
    return (
      <div
        className={`tmdb-image-placeholder ${className}`}
        aria-hidden
        style={{ aspectRatio: format === 'backdrop' ? 16 / 9 : 2 / 3 }}
      />
    )
  }

  return (
    <div
      className={`tmdb-image-wrap ${className}`}
      data-format={format}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Blur-up / skeleton: show until onLoad */}
      {!loaded && (
        <div
          className="tmdb-image-skeleton"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%)',
            backgroundSize: '200% 100%',
            animation: 'tmdb-shimmer 1.2s ease-in-out infinite',
          }}
        />
      )}
      <img
        src={src}
        srcSet={srcSet || undefined}
        sizes={defaultSizes || undefined}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.3s ease',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'relative',
        }}
      />
    </div>
  )
}
