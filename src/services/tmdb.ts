import { API, getApiKey } from '@/constants/api'
import type { TMDBConfig, TMDBPaginated, TMDBMovie } from '@/types/tmdb'

const key = () => getApiKey()

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`)
  return res.json()
}

/** Fetch configuration (base URL + sizes). Call once on app bootstrap. */
export async function fetchConfiguration(): Promise<TMDBConfig> {
  const url = `${API.CONFIG}?api_key=${key()}`
  return fetchJson<TMDBConfig>(url)
}

/** Fetch trending movies for the week. */
export async function fetchTrending(page = 1): Promise<TMDBPaginated<TMDBMovie>> {
  const url = `${API.TRENDING}?api_key=${key()}&page=${page}`
  return fetchJson<TMDBPaginated<TMDBMovie>>(url)
}

/** Search movies by query. */
export async function searchMovies(
  query: string,
  page = 1
): Promise<TMDBPaginated<TMDBMovie>> {
  const url = `${API.SEARCH}?api_key=${key()}&query=${encodeURIComponent(query)}&page=${page}`
  return fetchJson<TMDBPaginated<TMDBMovie>>(url)
}
