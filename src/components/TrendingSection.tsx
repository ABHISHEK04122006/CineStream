import { useRef, useEffect } from 'react'
import { Hero } from './Hero'
import { MovieCard } from './MovieCard'
import type { TMDBMovie } from '@/types/tmdb'

interface TrendingSectionProps {
  movies: TMDBMovie[]
  loading: boolean
  loadingMore: boolean
  hasMore: boolean
  onLoadMore: () => void
  onSelectMovie: (movie: TMDBMovie) => void
}

export function TrendingSection({
  movies,
  loading,
  loadingMore,
  hasMore,
  onLoadMore,
  onSelectMovie,
}: TrendingSectionProps) {
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMore || loading || loadingMore) return
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onLoadMore()
      },
      { rootMargin: '200px', threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, loading, loadingMore, onLoadMore])

  if (loading) {
    return (
      <div className="config-loading">
        <p>Loading trending movies…</p>
      </div>
    )
  }

  const [heroMovie, ...gridMovies] = movies

  return (
    <>
      {heroMovie && <Hero movie={heroMovie} />}
      <section aria-label="Trending movies">
        <div className="movies-grid">
          {gridMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={onSelectMovie}
            />
          ))}
        </div>
        {loadingMore && (
          <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)' }}>
            Loading more…
          </div>
        )}
        <div ref={sentinelRef} style={{ height: 1 }} aria-hidden />
      </section>
    </>
  )
}
