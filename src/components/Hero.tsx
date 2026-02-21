import { TMDBImage } from './TMDBImage'
import type { TMDBMovie } from '@/types/tmdb'

interface HeroProps {
  movie: TMDBMovie
}

export function Hero({ movie }: HeroProps) {
  return (
    <section className="hero" aria-label={`Featured: ${movie.title}`}>
      <div className="hero-backdrop">
        <TMDBImage
          path={movie.backdrop_path}
          format="backdrop"
          alt=""
          sizes="100vw"
          size="w1280"
        />
      </div>
      <div className="hero-gradient" aria-hidden />
      <div className="hero-info">
        <h1 className="hero-title">{movie.title}</h1>
        {movie.overview && (
          <p className="hero-overview">{movie.overview}</p>
        )}
      </div>
    </section>
  )
}
