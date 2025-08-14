import './index.css'

import {useState, useEffect} from 'react'

import Loader from 'react-loader-spinner'

import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

const TopRated = () => {
  const [topRatedMovies, setTopRatedMovies] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  const getTopRatedMovies = async (page = 1) => {
    const API_KEY = '8717114cdaef652c4e49aa6d4b64fb5e'
    const apiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`
    const response = await fetch(apiUrl)
    const data = await response.json()
    console.log('top rated', data)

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
    setTopRatedMovies(formattedData)
  }
  useEffect(() => {
    getTopRatedMovies()
  }, [])

  const renderLoader = () => (
    <div className="loader-container">
      <Loader color="red" type="ThreeDots" size={60} />
    </div>
  )

  const renderMovies = () => {
    const {movieInfo} = topRatedMovies
    if (!movieInfo) return
    console.log('Movies List', movieInfo)
    return (
      <div>
        <ul className="movie-unorder-list-container">
          {movieInfo.map(eachMovie => (
            <MovieCard key={eachMovie.id} movieDetails={eachMovie} />
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="popular-movie-container">
      <h1 className="popular-movies-title">Top Rated</h1>
      <hr className="horizontal-line" />
      {isLoading ? renderLoader() : renderMovies()}
      <Pagination
        totalPages={topRatedMovies.totalPages}
        apiCallBack={getTopRatedMovies}
      />
    </div>
  )
}

export default TopRated
