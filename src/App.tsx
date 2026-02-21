import { useState } from 'react'
import { ConfigProvider, useConfig } from '@/context/ConfigContext'
import { useDebouncedSearch } from '@/hooks/useDebouncedSearch'
import { useInfiniteTrending } from '@/hooks/useInfiniteTrending'
import { TrendingSection } from '@/components/TrendingSection'
import { MovieCard } from '@/components/MovieCard'
import { MovieDetailModal } from '@/components/MovieDetailModal'
import type { TMDBMovie } from '@/types/tmdb'
import './App.css'

function AppContent() {
  const { config, loading: configLoading, error: configError } = useConfig()
  const [selectedMovie, setSelectedMovie] = useState<TMDBMovie | null>(null)
  const {
    query,
    setQuery,
    results: searchResults,
    loading: searchLoading,
    error: searchError,
  } = useDebouncedSearch()
  const {
    movies: trendingMovies,
    loading: trendingLoading,
    loadingMore,
    hasMore,
    loadMore,
  } = useInfiniteTrending()

  if (configLoading || !config) {
    return (
      <div className="config-loading">
        <p>Loading configuration…</p>
      </div>
    )
  }

  if (configError) {
    return (
      <div className="config-error">
        <p>Failed to load configuration. Check your API key and network.</p>
        <p>{configError.message}</p>
      </div>
    )
  }

  const showSearch = query.trim().length > 0
  const movies = showSearch ? searchResults : trendingMovies
  const listLoading = showSearch ? searchLoading : trendingLoading

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(13,13,13,0.9)',
          backdropFilter: 'saturate(180%) blur(12px)',
          padding: '1rem 1.5rem',
          borderBottom: '1px solid #222',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
            CineStream
          </h1>
          <input
            type="search"
            className="search-bar"
            placeholder="Search movies…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search movies"
          />
        </div>
      </header>

      <main>
        {showSearch ? (
          <>
            {searchError && (
              <p style={{ padding: '1rem 1.5rem', color: '#f87171' }}>
                {searchError.message}
              </p>
            )}
            {listLoading && searchResults.length === 0 ? (
              <div className="config-loading" style={{ minHeight: 200 }}>
                <p>Searching…</p>
              </div>
            ) : searchResults.length > 0 ? (
              <section aria-label="Search results">
                <h2 style={{ padding: '1rem 1.5rem', margin: 0, fontSize: '1.25rem' }}>
                  Search results
                </h2>
                <div className="movies-grid">
                  {searchResults.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onSelect={setSelectedMovie}
                    />
                  ))}
                </div>
              </section>
            ) : query.trim() ? (
              <p style={{ padding: '2rem 1.5rem', color: 'var(--text-muted)' }}>
                No results for &quot;{query}&quot;
              </p>
            ) : null}
          </>
        ) : (
          <TrendingSection
            movies={trendingMovies}
            loading={trendingLoading}
            loadingMore={loadingMore}
            hasMore={hasMore}
            onLoadMore={loadMore}
            onSelectMovie={setSelectedMovie}
          />
        )}
      </main>

      {selectedMovie && (
        <MovieDetailModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  )
}

export default AppContent
