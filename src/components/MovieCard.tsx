import { TMDBImage } from './TMDBImage'
import type { TMDBMovie } from '@/types/tmdb'

interface MovieCardProps {
  movie: TMDBMovie
  onSelect: (movie: TMDBMovie) => void
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  return (
    <button
      type="button"
      className="movie-card"
      onClick={() => onSelect(movie)}
      style={{
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        textAlign: 'left',
        display: 'block',
      }}
    >
      <TMDBImage
        path={movie.poster_path}
        format="poster"
        alt={movie.title}
        className="movie-card-poster"
      />
      <div style={{ padding: '0.5rem 0.25rem 0' }}>
        <span
          style={{
            fontSize: '0.9rem',
            fontWeight: 600,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {movie.title}
        </span>
        {movie.release_date && (
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginTop: 2 }}>
            {new Date(movie.release_date).getFullYear()}
          </span>
        )}
      </div>
    </button>
  )
}
