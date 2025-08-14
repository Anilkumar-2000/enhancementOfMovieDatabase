import {useState, useEffect} from 'react'

import './index.css'

import Loader from 'react-loader-spinner'

import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

const Upcoming = () => {
  const [upcomingMovies, setUpcomingMovies] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  const getUpcomingMovies = async (page = 1) => {
    const API_KEY = '8717114cdaef652c4e49aa6d4b64fb5e'
    const apiUrl = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`
    const response = await fetch(apiUrl)
    const data = await response.json()
    setIsLoading(true)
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
    setUpcomingMovies(formattedData)
  }

  useEffect(() => {
    getUpcomingMovies()
  }, [])

  const renderLoader = () => (
    <div className="loader-container">
      <Loader color="red" type="ThreeDots" size={60} />
    </div>
  )

  const renderMovies = () => {
    const {movieInfo} = upcomingMovies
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
    <>
      <div className="popular-movie-container">
        <h1 className="popular-movies-title">Upcoming</h1>
        <hr className="horizontal-line" />
        {isLoading ? renderLoader() : renderMovies()}
        <Pagination
          totalPages={upcomingMovies.totalPages}
          apiCallBack={getUpcomingMovies}
        />
      </div>
    </>
  )
}

export default Upcoming
