import { useEffect, useRef } from 'react'
import { TMDBImage } from './TMDBImage'
import type { TMDBMovie } from '@/types/tmdb'

interface MovieDetailModalProps {
  movie: TMDBMovie
  onClose: () => void
}

export function MovieDetailModal({ movie, onClose }: MovieDetailModalProps) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={wrapRef}
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
            <TMDBImage
              path={movie.backdrop_path}
              format="backdrop"
              alt=""
              sizes="(max-width: 900px) 100vw, 900px"
              size="w1280"
            />
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1.5rem 1.5rem 2rem',
              background: 'linear-gradient(transparent, var(--bg-card))',
            }}
          >
            <h2 id="modal-title" className="hero-title" style={{ margin: 0, fontSize: '1.75rem' }}>
              {movie.title}
            </h2>
            {movie.release_date && (
              <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {new Date(movie.release_date).toLocaleDateString()}
                {movie.vote_average > 0 && (
                  <> · ★ {movie.vote_average.toFixed(1)}</>
                )}
              </p>
            )}
          </div>
        </div>
        <div style={{ padding: '1.5rem' }}>
          {movie.overview && (
            <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--text-muted)' }}>
              {movie.overview}
            </p>
          )}
        </div>
        <div style={{ padding: '0 1.5rem 1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '10px 20px',
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius)',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
