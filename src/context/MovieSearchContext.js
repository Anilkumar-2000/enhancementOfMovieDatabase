import {createContext, useState, useEffect} from 'react'

export const MovieSearchContext = createContext()

export const MovieSearchProvider = props => {
  const {children} = props
  const [searchInput, setSearchInput] = useState('')
  const [searchedMovies, setSearchedMovies] = useState({})
  const [isLoading, setIsLoading] = useState(true)
 
  // console.log('from context', searchInput)

  const getSearchedMovies = async (page = 1) => {
    const API_KEY = '8717114cdaef652c4e49aa6d4b64fb5e'
    const MOVIE_NAME = searchInput
    const apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${MOVIE_NAME}&page=${page}`
    const response = await fetch(apiUrl)
    const data = await response.json()
    console.log('searched movies', data)
    const formattedData = {
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      movieInfo: data.results.map(eachMovie => ({
        id: eachMovie.id,
        title: eachMovie.title,
        voteCount: eachMovie.vote_count,
        posterPath: `https://image.tmdb.org/t/p/w500${eachMovie.poster_path}`,
        voteAverage: eachMovie.vote_average,
      })),
    }
    setIsLoading(false)
    setSearchedMovies(formattedData)
  }

  useEffect(() => {
    console.log('searched movies', searchedMovies)
  }, [searchedMovies])

  return (
    <MovieSearchContext.Provider
      value={{
        searchInput,
        setSearchInput,
        getSearchedMovies,
        searchedMovies,
        isLoading,
       
      }}
    >
      {children}
    </MovieSearchContext.Provider>
  )
}
