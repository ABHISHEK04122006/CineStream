import { useState, useCallback, useRef, useEffect } from 'react'
import { searchMovies } from '@/services/tmdb'
import type { TMDBMovie } from '@/types/tmdb'

const DEBOUNCE_MS = 500

/** In-memory cache: query -> { page 1 results, total_pages } */
const searchCache = new Map<
  string,
  { results: TMDBMovie[]; total_pages: number; total_results: number }
>()

function getCached(query: string): { results: TMDBMovie[]; total_pages: number; total_results: number } | null {
  const key = query.trim().toLowerCase()
  if (!key) return null
  return searchCache.get(key) ?? null
}

function setCached(
  query: string,
  data: { results: TMDBMovie[]; total_pages: number; total_results: number }
) {
  const key = query.trim().toLowerCase()
  if (!key) return
  searchCache.set(key, data)
}

export interface SearchState {
  results: TMDBMovie[]
  loading: boolean
  error: Error | null
  totalPages: number
  totalResults: number
}

export function useDebouncedSearch() {
  const [query, setQueryState] = useState('')
  const [state, setState] = useState<SearchState>({
    results: [],
    loading: false,
    error: null,
    totalPages: 0,
    totalResults: 0,
  })

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const requestIdRef = useRef(0)

  const setQuery = useCallback((value: string) => {
    setQueryState(value)
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
      debounceRef.current = null
    }
    if (!value.trim()) {
      setState({
        results: [],
        loading: false,
        error: null,
        totalPages: 0,
        totalResults: 0,
      })
      return
    }
    const cached = getCached(value)
    if (cached) {
      setState({
        results: cached.results,
        loading: false,
        error: null,
        totalPages: cached.total_pages,
        totalResults: cached.total_results,
      })
      return
    }
    setState((s) => ({ ...s, loading: true, error: null }))
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null
      const currentRequestId = ++requestIdRef.current
      searchMovies(value, 1)
        .then((data) => {
          if (currentRequestId !== requestIdRef.current) return
          setCached(value, {
            results: data.results,
            total_pages: data.total_pages,
            total_results: data.total_results,
          })
          setState({
            results: data.results,
            loading: false,
            error: null,
            totalPages: data.total_pages,
            totalResults: data.total_results,
          })
        })
        .catch((err) => {
          if (currentRequestId !== requestIdRef.current) return
          setState((s) => ({
            ...s,
            loading: false,
            error: err instanceof Error ? err : new Error(String(err)),
          }))
        })
    }, DEBOUNCE_MS)
  }, [])

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  return { query, setQuery, ...state }
}
