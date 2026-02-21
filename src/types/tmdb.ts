export interface TMDBConfig {
  images: {
    secure_base_url: string
    poster_sizes: string[]
    backdrop_sizes: string[]
  }
}

export interface TMDBMovie {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string | null
  release_date: string | null
  vote_average: number
  vote_count: number
}

export interface TMDBPaginated<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}
