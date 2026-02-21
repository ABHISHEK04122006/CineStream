import { useState, useCallback, useRef, useEffect } from 'react'
import { fetchTrending } from '@/services/tmdb'
import type { TMDBMovie } from '@/types/tmdb'

export function useInfiniteTrending() {
  const [movies, setMovies] = useState<TMDBMovie[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const loadingRef = useRef(false)

  const loadPage = useCallback(async (pageNum: number, append: boolean) => {
    if (loadingRef.current) return
    loadingRef.current = true
    if (pageNum === 1) setLoading(true)
    else setLoadingMore(true)
    setError(null)
    try {
      const data = await fetchTrending(pageNum)
      setMovies((prev) => (append ? [...prev, ...data.results] : data.results))
      setHasMore(data.page < data.total_pages)
      setPage(data.page)
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
    } finally {
      setLoading(false)
      setLoadingMore(false)
      loadingRef.current = false
    }
  }, [])

  useEffect(() => {
    loadPage(1, false)
  }, [loadPage])

  const loadMore = useCallback(() => {
    if (!loading && !loadingMore && hasMore) {
      loadPage(page + 1, true)
    }
  }, [loading, loadingMore, hasMore, page, loadPage])

  return { movies, loading, loadingMore, error, loadMore, hasMore }
}
