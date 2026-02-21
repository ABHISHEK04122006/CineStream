/**
 * API constants – keys come from environment, never hardcoded in components.
 */
const TMDB_BASE = 'https://api.themoviedb.org/3'

export const API = {
  BASE: TMDB_BASE,
  CONFIG: `${TMDB_BASE}/configuration`,
  TRENDING: `${TMDB_BASE}/trending/movie/week`,
  SEARCH: `${TMDB_BASE}/search/movie`,
} as const

export function getApiKey(): string {
  const key = import.meta.env.VITE_TMDB_API_KEY
  if (!key) throw new Error('VITE_TMDB_API_KEY is not set in .env')
  return key
}
