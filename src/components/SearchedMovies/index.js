import {MovieSearchContext} from '../../context/MovieSearchContext'

import {useContext, useEffect} from 'react'
import MovieCard from '../MovieCard'

import Loader from 'react-loader-spinner'

const SearchedMovies = () => {
  const {searchedMovies, isLoading} = useContext(MovieSearchContext)
  if (!searchedMovies?.movieInfo) return null
  console.log('from itSelf component', searchedMovies.movieInfo)

  const renderLoader = () => (
    <div className="loader-container">
      <Loader color="red" type="ThreeDots" size={60} />
    </div>
  )

  const renderMovies = () => {
    const {movieInfo} = searchedMovies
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
      {isLoading ? renderLoader() : renderMovies()}
    </div>
  )
}

export default SearchedMovies
